import { faker } from '@faker-js/faker'

import { db } from './db'
import { webhooks } from './db/schema'

const eventTypes = [
  'checkout.session.completed',
  'payment_intent.succeeded',
  'payment_intent.payment_failed',
  'charge.succeeded',
  'charge.failed',
  'charge.refunded',
  'invoice.payment_succeeded',
  'invoice.payment_failed',
  'customer.subscription.created',
  'customer.subscription.updated',
  'customer.subscription.deleted',
  'customer.source.created',
  'customer.source.updated',
  'customer.source.deleted',
  'payment_method.attached',
  'payment_method.detached',
  'payout.paid',
  'payout.failed',
  'refund.created',
  'refund.failed',
]

const pathnames = ['/stripe/webhook', '/api/webhooks/stripe', '/hooks/stripe']

function buildStripeEventBody(
  eventType: string,
  amount: number,
  currency: string,
) {
  const eventId = `evt_${faker.string.alphanumeric(14)}`
  const objectId = `obj_${faker.string.alphanumeric(12)}`
  const customerId = `cus_${faker.string.alphanumeric(12)}`
  const createdAt = Math.floor(faker.date.recent({ days: 30 }).getTime() / 1000)

  const basePayload = {
    id: eventId,
    object: 'event',
    api_version: '2024-06-20',
    created: createdAt,
    data: {
      object: {},
    },
    livemode: false,
    pending_webhooks: faker.number.int({ min: 1, max: 3 }),
    request: {
      id: `req_${faker.string.alphanumeric(8)}`,
      idempotency_key: faker.string.alphanumeric(16),
    },
    type: eventType,
  }

  switch (eventType) {
    case 'checkout.session.completed':
      return JSON.stringify({
        ...basePayload,
        data: {
          object: {
            id: objectId,
            object: 'checkout.session',
            amount_total: amount,
            currency,
            customer: customerId,
            payment_status: 'paid',
            mode: 'payment',
            metadata: {
              order_id: faker.string.alphanumeric(10),
            },
          },
        },
      })

    case 'payment_intent.succeeded':
    case 'payment_intent.payment_failed':
      return JSON.stringify({
        ...basePayload,
        data: {
          object: {
            id: objectId,
            object: 'payment_intent',
            amount,
            currency,
            customer: customerId,
            status: eventType.includes('failed')
              ? 'requires_payment_method'
              : 'succeeded',
          },
        },
      })

    case 'charge.succeeded':
    case 'charge.failed':
    case 'charge.refunded':
      return JSON.stringify({
        ...basePayload,
        data: {
          object: {
            id: objectId,
            object: 'charge',
            amount,
            currency,
            paid: eventType !== 'charge.failed',
            refunded: eventType === 'charge.refunded',
            customer: customerId,
          },
        },
      })

    case 'invoice.payment_succeeded':
    case 'invoice.payment_failed':
      return JSON.stringify({
        ...basePayload,
        data: {
          object: {
            id: objectId,
            object: 'invoice',
            amount_paid: amount,
            currency,
            customer: customerId,
            status: eventType.includes('failed') ? 'open' : 'paid',
          },
        },
      })

    case 'customer.subscription.created':
    case 'customer.subscription.updated':
    case 'customer.subscription.deleted':
      return JSON.stringify({
        ...basePayload,
        data: {
          object: {
            id: objectId,
            object: 'subscription',
            customer: customerId,
            status: eventType.includes('deleted') ? 'canceled' : 'active',
            cancel_at_period_end: eventType.includes('updated'),
            items: {
              data: [
                {
                  id: `si_${faker.string.alphanumeric(10)}`,
                  price: `price_${faker.string.alphanumeric(10)}`,
                },
              ],
            },
          },
        },
      })

    case 'customer.source.created':
    case 'customer.source.updated':
    case 'customer.source.deleted':
      return JSON.stringify({
        ...basePayload,
        data: {
          object: {
            id: objectId,
            object: 'source',
            customer: customerId,
            status: 'chargeable',
            brand: faker.helpers.arrayElement(['Visa', 'Mastercard', 'Amex']),
          },
        },
      })

    case 'payment_method.attached':
    case 'payment_method.detached':
      return JSON.stringify({
        ...basePayload,
        data: {
          object: {
            id: objectId,
            object: 'payment_method',
            customer: customerId,
            type: 'card',
            card: {
              brand: 'visa',
              last4: faker.string.numeric(4),
            },
          },
        },
      })

    case 'payout.paid':
    case 'payout.failed':
      return JSON.stringify({
        ...basePayload,
        data: {
          object: {
            id: objectId,
            object: 'payout',
            amount,
            currency,
            status: eventType.includes('failed') ? 'failed' : 'paid',
            arrival_date: createdAt,
          },
        },
      })

    case 'refund.created':
    case 'refund.failed':
      return JSON.stringify({
        ...basePayload,
        data: {
          object: {
            id: objectId,
            object: 'refund',
            amount,
            currency,
            status: eventType.includes('failed') ? 'failed' : 'succeeded',
            payment_intent: `pi_${faker.string.alphanumeric(12)}`,
          },
        },
      })

    default:
      return JSON.stringify({
        ...basePayload,
        data: {
          object: {
            id: objectId,
            object: 'payment_intent',
            amount,
            currency,
            customer: customerId,
            status: 'succeeded',
          },
        },
      })
  }
}

async function main() {
  await db.delete(webhooks)

  const records = Array.from({ length: 60 }, (_, index) => {
    const eventType = eventTypes[index % eventTypes.length]
    const amount = faker.number.int({ min: 1000, max: 50000 })
    const currency = faker.helpers.arrayElement(['usd', 'eur', 'gbp'])
    const body = buildStripeEventBody(eventType, amount, currency)
    const bodyString = JSON.stringify(JSON.parse(body), null, 2)

    return {
      method: 'POST',
      pathname: pathnames[index % pathnames.length],
      ip: faker.internet.ipv4(),
      statusCode: faker.helpers.arrayElement([200, 200, 201, 202, 204]),
      contentType: 'application/json',
      contentLength: Buffer.byteLength(bodyString, 'utf8'),
      queryParams: faker.datatype.boolean()
        ? { source: 'stripe', environment: 'test' }
        : {},
      headers: {
        'content-type': 'application/json',
        'stripe-signature': `t=${Math.floor(Date.now() / 1000)},v1=${faker.string.alphanumeric(32)}`,
        'user-agent': faker.internet.userAgent(),
      },
      body: bodyString,
    }
  })

  await db.insert(webhooks).values(records)

  console.log(`Inserted ${records.length} Stripe webhooks into the database.`)
}

main().catch((error) => {
  console.error('Failed to seed the database.', error)
  process.exit(1)
})

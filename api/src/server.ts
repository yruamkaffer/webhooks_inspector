import { fastifyCors } from '@fastify/cors'
import { fastifySwagger } from '@fastify/swagger'
import ScalarApiReference from '@scalar/fastify-api-reference'
import { fastify } from 'fastify'
import {
  jsonSchemaTransform,
  serializerCompiler,
  validatorCompiler,
  type ZodTypeProvider,
} from 'fastify-type-provider-zod'
import { listWebhooks } from './routes/list-webhooks.js'
import { env } from './env.js'
import { getWebhook } from './routes/get-webhook.js'
import { deleteWebhook } from './routes/delete-webhook.js'
import { captureWebhook } from './routes/capture-webhook.js'
import { generateHandler } from './routes/generate-handler.js'

const app = fastify().withTypeProvider<ZodTypeProvider>()

app.setValidatorCompiler(validatorCompiler)
app.setSerializerCompiler(serializerCompiler)

app.register(fastifyCors, {
  origin: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  credentials: true,
})

app.register(fastifySwagger, {
  openapi: {
    info: {
      title: 'Webhook Inspector API',
      description: 'API for capturing and inspecting webhook requests',
      version: '1.0.0',
    },
  },
  transform: jsonSchemaTransform,
})

app.register(ScalarApiReference, {
  routePrefix: '/docs',
})

app.register(listWebhooks)
app.register(getWebhook)
app.register(deleteWebhook)
app.register(captureWebhook)
app.register(generateHandler)

async function start() {
  try {
    await app.ready()

    console.log('ROTAS REGISTRADAS:')
    console.log(app.printRoutes())

    console.log(
      'Existe POST /api/generate:',
      app.hasRoute({
        method: 'POST',
        url: '/api/generate',
      }),
    )

    const address = await app.listen({
      port: env.PORT,
      host: '0.0.0.0',
    })

    console.log(`HTTP Server running on ${address}`)
    console.log(`Docs available on ${address}/docs`)
    console.log(`Porta configurada no .env: ${env.PORT}`)
  } catch (error) {
    app.log.error(error)
    process.exit(1)
  }
}

void start()

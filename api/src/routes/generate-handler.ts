import { google } from '@ai-sdk/google'
import { generateText } from 'ai'
import { inArray } from 'drizzle-orm'
import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod'
import { z } from 'zod'

import { db } from '../db/index.js'
import { webhooks } from '../db/schema/webhooks.js'

// Fica fora e antes da rota.
// Ela procura o statusCode dentro do erro retornado pela IA.
function getErrorStatusCode(error: unknown): number | undefined {
  if (typeof error !== 'object' || error === null) {
    return undefined
  }

  if ('statusCode' in error && typeof error.statusCode === 'number') {
    return error.statusCode
  }

  if ('lastError' in error) {
    return getErrorStatusCode(error.lastError)
  }

  return undefined
}

export const generateHandler: FastifyPluginAsyncZod = async (app) => {
  app.post(
    '/api/generate',
    {
      schema: {
        summary: 'Generate a TypeScript handler',
        tags: ['webhooks'],

        body: z.object({
          webhookIds: z.array(z.string()).min(1),
        }),

        response: {
          201: z.object({
            code: z.string(),
          }),

          400: z.object({
            message: z.string(),
          }),

          503: z.object({
            message: z.string(),
          }),

          500: z.object({
            message: z.string(),
          }),
        },
      },
    },

    async (request, reply) => {
      // Esse try envolve toda a execução da rota.
      try {
        const { webhookIds } = request.body

        console.log('[generate] IDs recebidos:', webhookIds)

        const result = await db
          .select({
            body: webhooks.body,
          })
          .from(webhooks)
          .where(inArray(webhooks.id, webhookIds))

        console.log('[generate] Webhooks encontrados:', result.length)

        if (result.length === 0) {
          return reply.status(400).send({
            message: 'Nenhum webhook foi encontrado.',
          })
        }

        const webhooksBodies = result
          .map((webhook) => {
            if (typeof webhook.body === 'string') {
              return webhook.body
            }

            return JSON.stringify(webhook.body, null, 2)
          })
          .join('\n\n')

        const { text } = await generateText({
          model: google('gemini-3.1-flash-lite'),

          prompt: `
Generate a TypeScript function that serves as a handler for multiple webhook events.

The function should handle the following webhook events with example payloads:

${webhooksBodies}

The generated code should include:

- A main function that takes the webhook request body as input.
- Zod schemas for each event type.
- Logic to handle each event based on the validated data.
- Appropriate error handling for invalid payloads.

Return only the TypeScript code.
Do not include markdown symbols, introductions or explanations.
          `.trim(),
        })

        return reply.status(201).send({
          code: text,
        })
      } catch (error) {
        // Este é o "catch externo":
        // ele pega erros do banco e da chamada ao Gemini.
        console.error('[generate] Erro completo:', error)

        const statusCode = getErrorStatusCode(error)

        if (statusCode === 503) {
          return reply.status(503).send({
            message:
              'A inteligência artificial está temporariamente sobrecarregada. Aguarde alguns instantes e tente novamente.',
          })
        }

        return reply.status(500).send({
          message: 'Não foi possível gerar o handler.',
        })
      }
    },
  )
}

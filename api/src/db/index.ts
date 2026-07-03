import { drizle } from 'drizzle-orm/node-postgres'
import { env } from '@/env'
import * as schema from './schema'

export const db = drizle(env.DATABASE_URL, {
    schema,
    casing: 'snake_case'
})
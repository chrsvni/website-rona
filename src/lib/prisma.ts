import { Prisma, PrismaClient } from '@/generated/prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import { Pool } from 'pg'

const CURRENT_SCHEMA_SIGNATURE = JSON.stringify({
  models: Object.keys(Prisma.ModelName),
  screeningFields: Object.keys(Prisma.ScreeningScalarFieldEnum),
})

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
  prismaSchemaSignature: string | undefined
  pgPool: Pool | undefined
}

function createPrismaClient(): PrismaClient {
  const connectionString = process.env.DATABASE_URL
  const pool = globalForPrisma.pgPool ?? new Pool({ connectionString })
  if (process.env.NODE_ENV !== 'production') {
    globalForPrisma.pgPool = pool
  }
  const adapter = new PrismaPg(pool)
  return new PrismaClient({ adapter })
}

function hasCurrentSchema(
  client: PrismaClient | undefined
): client is PrismaClient {
  if (!client) return false
  if (globalForPrisma.prismaSchemaSignature !== CURRENT_SCHEMA_SIGNATURE) {
    return false
  }
  const runtime = (
    client as unknown as {
      _runtimeDataModel?: {
        models?: {
          Screening?: { fields?: Array<{ name: string }> }
        }
      }
    }
  )._runtimeDataModel
  const screeningFields = runtime?.models?.Screening?.fields
  return (
    Array.isArray(screeningFields) &&
    screeningFields.some((f) => f.name === 'registrationNumber')
  )
}

export const prisma = hasCurrentSchema(globalForPrisma.prisma)
  ? globalForPrisma.prisma
  : createPrismaClient()

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma
  globalForPrisma.prismaSchemaSignature = CURRENT_SCHEMA_SIGNATURE
}

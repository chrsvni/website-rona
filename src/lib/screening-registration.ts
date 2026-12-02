import { prisma } from '@/lib/prisma'

const WIB_OFFSET_MS = 7 * 60 * 60 * 1000
const REGISTRATION_PREFIX = 'SKR'

export interface WibDateParts {
  year: number
  month: number
  day: number
  dateStr: string
  dayStartUtc: Date
  dayEndUtc: Date
}

/** Menghitung komponen tanggal dan rentang hari penuh berdasarkan zona waktu WIB (UTC+7). */
export function getWibDateParts(date: Date): WibDateParts {
  const wib = new Date(date.getTime() + WIB_OFFSET_MS)
  const year = wib.getUTCFullYear()
  const month = wib.getUTCMonth() + 1
  const day = wib.getUTCDate()

  const yyyy = String(year)
  const mm = String(month).padStart(2, '0')
  const dd = String(day).padStart(2, '0')
  const dateStr = `${yyyy}${mm}${dd}`

  const dayStartUtc = new Date(
    Date.UTC(year, month - 1, day, 0, 0, 0, 0) - WIB_OFFSET_MS
  )
  const dayEndUtc = new Date(dayStartUtc.getTime() + 24 * 60 * 60 * 1000)

  return { year, month, day, dateStr, dayStartUtc, dayEndUtc }
}

export function formatRegistrationNumber(
  dateStr: string,
  sequence: number
): string {
  return `${REGISTRATION_PREFIX}-${dateStr}-${String(sequence).padStart(3, '0')}`
}

function parseSequenceForDate(
  registrationNumber: string | null | undefined,
  dateStr: string
): number | null {
  if (!registrationNumber) return null
  const prefix = `${REGISTRATION_PREFIX}-${dateStr}-`
  if (!registrationNumber.startsWith(prefix)) return null
  const suffix = registrationNumber.slice(prefix.length)
  if (!/^\d+$/.test(suffix)) return null
  const parsed = Number.parseInt(suffix, 10)
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null
}

async function fetchDayScreenings(dayStartUtc: Date, dayEndUtc: Date) {
  return prisma.screening.findMany({
    where: {
      OR: [
        { completedAt: { gte: dayStartUtc, lt: dayEndUtc } },
        { completedAt: null, createdAt: { gte: dayStartUtc, lt: dayEndUtc } },
      ],
    },
    select: {
      id: true,
      registrationNumber: true,
      completedAt: true,
      createdAt: true,
    },
  })
}

/** Menghasilkan nomor registrasi skrining berikutnya (SKR-YYYYMMDD-NNN) pada tanggal WIB target. */
export async function getNextScreeningRegistrationNumber(
  targetDate: Date,
  minSequence = 1
): Promise<{ registrationNumber: string; sequence: number; dateStr: string }> {
  const { dateStr, dayStartUtc, dayEndUtc } = getWibDateParts(targetDate)
  const prefix = `${REGISTRATION_PREFIX}-${dateStr}-`

  const [sameDayRows, samePrefixRows] = await Promise.all([
    fetchDayScreenings(dayStartUtc, dayEndUtc),
    prisma.screening.findMany({
      where: {
        registrationNumber: { startsWith: prefix },
      },
      select: { registrationNumber: true },
    }),
  ])

  let maxExplicitSeq = 0
  for (const row of [...sameDayRows, ...samePrefixRows]) {
    const seq = parseSequenceForDate(row.registrationNumber, dateStr)
    if (seq !== null && seq > maxExplicitSeq) {
      maxExplicitSeq = seq
    }
  }

  const sequence = Math.max(
    sameDayRows.length + 1,
    maxExplicitSeq + 1,
    minSequence
  )

  return {
    registrationNumber: formatRegistrationNumber(dateStr, sequence),
    sequence,
    dateStr,
  }
}

/** Mengembalikan nomor registrasi tersimpan, atau fallback deterministik untuk data skrining lama. */
export async function resolveScreeningRegistrationNumber(screening: {
  id: string
  registrationNumber?: string | null
  completedAt?: Date | string | null
  createdAt: Date | string
}): Promise<string> {
  if (screening.registrationNumber) {
    return screening.registrationNumber
  }

  const refDate = new Date(screening.completedAt ?? screening.createdAt)
  const { dateStr, dayStartUtc, dayEndUtc } = getWibDateParts(refDate)

  const sameDayRows = await fetchDayScreenings(dayStartUtc, dayEndUtc)
  const sorted = [...sameDayRows].sort((a, b) => {
    const aTime = (a.completedAt ?? a.createdAt).getTime()
    const bTime = (b.completedAt ?? b.createdAt).getTime()
    if (aTime !== bTime) return aTime - bTime
    const aCreated = a.createdAt.getTime()
    const bCreated = b.createdAt.getTime()
    if (aCreated !== bCreated) return aCreated - bCreated
    return a.id.localeCompare(b.id)
  })

  const usedSequences = new Set<number>()
  for (const row of sorted) {
    const seq = parseSequenceForDate(row.registrationNumber, dateStr)
    if (seq !== null) {
      usedSequences.add(seq)
    }
  }

  let candidateSeq = 1
  for (const row of sorted) {
    if (row.registrationNumber) continue
    while (usedSequences.has(candidateSeq)) {
      candidateSeq += 1
    }
    if (row.id === screening.id) {
      return formatRegistrationNumber(dateStr, candidateSeq)
    }
    usedSequences.add(candidateSeq)
    candidateSeq += 1
  }

  return formatRegistrationNumber(dateStr, Math.max(1, sorted.length))
}

export function isPrismaUniqueError(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    (error as { code?: unknown }).code === 'P2002'
  )
}

/** Menjalankan proses simpan skrining dengan nomor registrasi unik dan retry bila terjadi tabrakan bersamaan. */
export async function createScreeningWithRegistration<T>(
  createFn: (registrationNumber: string, completedAt: Date) => Promise<T>
): Promise<T> {
  const completedAt = new Date()
  let minSequence = 1

  for (let attempt = 0; attempt < 5; attempt++) {
    const { registrationNumber, sequence } =
      await getNextScreeningRegistrationNumber(completedAt, minSequence)
    try {
      return await createFn(registrationNumber, completedAt)
    } catch (error) {
      if (isPrismaUniqueError(error) && attempt < 4) {
        minSequence = sequence + 1
        continue
      }
      throw error
    }
  }

  throw new Error('Gagal membuat nomor registrasi skrining yang unik.')
}

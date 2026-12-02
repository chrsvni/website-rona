import { prisma } from '@/lib/prisma'
import {
  computeScaleValidationStats,
  type DomainCode,
  type DomainGuttmanEvaluation,
  type GuttmanScreeningResult,
} from '@/lib/guttman-instrument'
import { InstrumenConsole } from './instrumen-console'

export const dynamic = 'force-dynamic'

const DOMAINS: DomainCode[] = ['DISLEKSIA', 'DISGRAFIA', 'DISKALKULIA']

export default async function AdminInstrumenPage() {
  const screenings = await prisma.screening.findMany({
    where: { instrumentVersion: 'GUTTMAN_V1' },
    select: { id: true, guttmanSummary: true },
  })

  const domainBuckets: Record<DomainCode, DomainGuttmanEvaluation[]> = {
    DISLEKSIA: [],
    DISGRAFIA: [],
    DISKALKULIA: [],
  }

  for (const sc of screenings) {
    if (!sc.guttmanSummary) continue
    try {
      const parsed = JSON.parse(sc.guttmanSummary) as GuttmanScreeningResult
      for (const dr of parsed.domainResults ?? []) {
        if (domainBuckets[dr.domain]) {
          domainBuckets[dr.domain].push(dr)
        }
      }
    } catch {
    }
  }

  const domainStats = DOMAINS.map((d) =>
    computeScaleValidationStats(d, domainBuckets[d])
  )

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <InstrumenConsole
        initialTotalRecords={screenings.length}
        initialDomainStats={domainStats}
      />
    </div>
  )
}

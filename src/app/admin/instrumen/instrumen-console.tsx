import { BarChart3, Download } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { DomainValidationStats } from '@/lib/guttman-instrument'

interface InstrumenConsoleProps {
  initialTotalRecords: number
  initialDomainStats: DomainValidationStats[]
}

export function InstrumenConsole({
  initialTotalRecords,
  initialDomainStats,
}: InstrumenConsoleProps) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0A4174]">
            <BarChart3 className="h-3.5 w-3.5" />
            <span>Laporan Data Uji (Read-Only)</span>
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#001D39]">
            Ringkasan Data Uji Skrining
          </h1>
          <p className="text-xs sm:text-sm text-[#49769F]">
            Pantau rekapitulasi hasil pengamatan siswa dan unduh data uji
            skrining dalam format CSV. Ketentuan batas penilaian instrumen
            bersifat tetap di sistem.
          </p>
        </div>

        <a href="/api/admin/guttman-validation?format=csv">
          <Button
            type="button"
            size="sm"
            className="bg-[#0A4174] hover:bg-[#001D39] text-white rounded-xl text-xs h-10 px-4"
          >
            <Download className="h-3.5 w-3.5 mr-1.5" />
            Unduh Data CSV
          </Button>
        </a>
      </div>

      <div className="glass-card p-6 rounded-3xl border border-[#BDD8E9]/70 space-y-1">
        <h2 className="text-base font-bold text-[#001D39]">
          Ringkasan Data Uji Coba Skrining
        </h2>
        <p className="text-xs text-[#49769F]">
          Rekapitulasi dari <strong>{initialTotalRecords}</strong> hasil
          skrining siswa yang terekam untuk melihat ketercapaian tiap tanda dan
          konsistensi urutan kesulitan.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {initialDomainStats.map((stat) => (
          <div
            key={stat.domain}
            className="glass-card p-6 rounded-3xl border border-[#BDD8E9]/70 space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#BDD8E9]/50 pb-3">
              <div>
                <h3 className="text-base font-bold text-[#001D39]">
                  {stat.domainName}
                </h3>
                <p className="text-xs text-[#49769F]">
                  Total sampel: <strong>{stat.sampleCount}</strong> siswa •
                  Urutan konsisten: <strong>{stat.sequentialCount}</strong> •
                  Urutan melompat: <strong>{stat.nonSequentialCount}</strong>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Badge
                  variant={stat.sampleCount > 0 ? 'secondary' : 'outline'}
                >
                  {stat.sampleCount} Siswa Tercatat
                </Badge>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-[#001D39]">
                <thead>
                  <tr className="border-b border-[#BDD8E9] text-[#49769F] uppercase text-[10px]">
                    <th className="py-2 pr-3 font-bold">No.</th>
                    <th className="py-2 pr-3 font-bold">Tanda Kesulitan</th>
                    <th className="py-2 pr-3 font-bold">Jumlah Tampak</th>
                    <th className="py-2 font-bold">
                      Persentase Siswa yang Menunjukkan Tanda
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#BDD8E9]/40">
                  {stat.itemStats.map((it) => (
                    <tr key={it.code}>
                      <td className="py-2 pr-3 font-semibold text-[#49769F]">
                        #{it.order}
                      </td>
                      <td className="py-2 pr-3 font-medium">
                        {it.signObserved}
                      </td>
                      <td className="py-2 pr-3 font-bold">
                        {it.visibleCount}
                      </td>
                      <td className="py-2">
                        <div className="flex items-center gap-2">
                          <div className="w-28 bg-[#e8f3fa] h-2 rounded-full overflow-hidden">
                            <div
                              className="bg-[#0A4174] h-full"
                              style={{
                                width: `${it.endorsementPercent}%`,
                              }}
                            />
                          </div>
                          <span className="font-semibold">
                            {it.endorsementPercent}%
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

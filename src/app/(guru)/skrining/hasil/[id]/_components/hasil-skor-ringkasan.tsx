import { AlertTriangle, CheckCircle2 } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import type { GuttmanScreeningResult } from '@/lib/guttman-instrument'
import type { ScreeningDetailItem } from './types'

interface HasilSkorRingkasanProps {
  screening: ScreeningDetailItem
}

function parseGuttmanSummary(raw?: string | null): GuttmanScreeningResult | null {
  if (!raw) return null
  try {
    return JSON.parse(raw) as GuttmanScreeningResult
  } catch {
    return null
  }
}

export function HasilSkorRingkasan({ screening }: HasilSkorRingkasanProps) {
  const guttman = parseGuttmanSummary(screening.guttmanSummary)

  if (!guttman) {
    return (
      <div className="space-y-2">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#0A4174]">
          1. Ringkasan Skor &amp; Persentase Indikasi
        </h3>
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="p-3 rounded-xl bg-[#f0f7fc] border border-[#BDD8E9]">
            <span className="text-[10px] text-[#49769F] block">
              Total Skor Perilaku
            </span>
            <span className="text-lg font-black text-[#001D39]">
              {screening.totalScore} / {screening.maxPossibleScore}
            </span>
          </div>
          <div className="p-3 rounded-xl bg-[#f0f7fc] border border-[#BDD8E9]">
            <span className="text-[10px] text-[#49769F] block">
              Persentase Hambatan
            </span>
            <span className="text-lg font-black text-[#0A4174]">
              {screening.percentageScore}%
            </span>
          </div>
          <div className="p-3 rounded-xl bg-[#f0f7fc] border border-[#BDD8E9]">
            <span className="text-[10px] text-[#49769F] block">
              Tingkat Risiko Ditetapkan
            </span>
            <span
              className={`text-lg font-black ${
                screening.riskLevel === 'Tinggi'
                  ? 'text-rose-700'
                  : screening.riskLevel === 'Sedang'
                    ? 'text-amber-700'
                    : 'text-emerald-700'
              }`}
            >
              {screening.riskLevel}
            </span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <h3 className="text-xs font-bold uppercase tracking-wider text-[#0A4174]">
        1. Ringkasan Skor &amp; Rincian Pengamatan
      </h3>

      {/* Tabel Ringkasan */}
      <div className="overflow-x-auto rounded-xl border border-[#BDD8E9] bg-white">
        <table className="w-full text-left text-xs text-[#001D39]">
          <thead className="bg-[#f0f7fc]">
            <tr className="border-b border-[#BDD8E9] text-[#49769F] uppercase text-[10px]">
              <th className="py-2.5 px-3 font-bold">Bidang</th>
              <th className="py-2.5 px-3 font-bold">
                Jumlah Tanda (0–10)
              </th>
              <th className="py-2.5 px-3 font-bold">
                Tanda Terberat yang Tampak
              </th>
              <th className="py-2.5 px-3 font-bold">Urutan Konsisten</th>
              <th className="py-2.5 px-3 font-bold">Kategori Hasil</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#BDD8E9]/50">
            {guttman.domainResults.map((dom) => {
              const highestItemObj = dom.highestVisibleOrder
                ? dom.items.find((it) => it.order === dom.highestVisibleOrder)
                : null
              return (
                <tr key={dom.domain}>
                  <td className="py-2.5 px-3 font-bold text-[#0A4174]">
                    {dom.domainName}
                  </td>
                  <td className="py-2.5 px-3 font-black text-sm">
                    {dom.totalVisible} / 10
                  </td>
                  <td className="py-2.5 px-3 font-semibold">
                    {highestItemObj
                      ? `Tanda #${highestItemObj.order} — ${highestItemObj.signObserved}`
                      : '-'}
                  </td>
                  <td className="py-2.5 px-3">
                    {dom.isSequential ? (
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-bold">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Ya
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-amber-700 font-bold">
                        <AlertTriangle className="h-3.5 w-3.5" /> Tidak
                      </span>
                    )}
                  </td>
                  <td className="py-2.5 px-3">
                    <Badge
                      variant={
                        dom.riskLevel === 'Tinggi'
                          ? 'destructive'
                          : dom.riskLevel === 'Sedang'
                            ? 'warning'
                            : 'success'
                      }
                    >
                      {dom.categoryLabel}
                    </Badge>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Rincian Tanda per Bidang */}
      {guttman.domainResults.map((dom) => (
        <div
          key={dom.domain}
          className="rounded-xl border border-[#BDD8E9]/80 bg-[#fcfdff] p-3.5 space-y-2.5"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#0A4174]">
              Rincian Pengamatan {dom.domainName}
            </span>
            <span className="text-[11px] font-semibold text-[#49769F]">
              Skor {dom.totalVisible}/10 • Urutan:{' '}
              {dom.isSequential ? 'Konsisten' : 'Melompat'}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-[11px] text-[#001D39]">
              <thead>
                <tr className="border-b border-[#BDD8E9]/70 text-[#49769F] text-[10px]">
                  <th className="py-1.5 pr-2 font-bold">No.</th>
                  <th className="py-1.5 pr-2 font-bold">Tanda yang Diamati</th>
                  <th className="py-1.5 pr-2 font-bold">Dari Tugas</th>
                  <th className="py-1.5 pr-2 font-bold">Catatan Tugas</th>
                  <th className="py-1.5 pr-2 font-bold">Batas Ketentuan</th>
                  <th className="py-1.5 font-bold text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#BDD8E9]/30">
                {dom.items.map((item) => (
                  <tr key={item.code}>
                    <td className="py-1.5 pr-2 font-bold text-[#0A4174]">
                      #{item.order}
                    </td>
                    <td className="py-1.5 pr-2">{item.signObserved}</td>
                    <td className="py-1.5 pr-2 text-[#49769F]">
                      Tugas {11 - item.order}
                    </td>
                    <td className="py-1.5 pr-2 text-[#49769F]">
                      {item.observedSummary}
                    </td>
                    <td className="py-1.5 pr-2 text-[#49769F]">
                      {item.ruleDescription.replaceAll('*', '')}
                    </td>
                    <td className="py-1.5 text-right font-bold">
                      {item.visible === 1 ? (
                        <span className="text-rose-700">Tampak (1)</span>
                      ) : (
                        <span className="text-emerald-700">Tidak (0)</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  )
}

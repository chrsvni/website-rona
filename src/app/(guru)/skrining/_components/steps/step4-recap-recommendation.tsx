import {
  AlertTriangle,
  CheckCircle2,
  Printer,
  ShieldAlert,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { GuttmanScreeningResult } from '@/lib/guttman-instrument'

interface Step4RecapRecommendationProps {
  studentName: string
  studentClass: string
  guttmanPreview: GuttmanScreeningResult
  dailyIndication: string
  savedScreeningId: string | null
  isSubmitting: boolean
  onSave: () => void
  onPrint: () => void
}

export function Step4RecapRecommendation({
  studentName,
  studentClass,
  guttmanPreview,
  dailyIndication,
  savedScreeningId,
  isSubmitting,
  onSave,
  onPrint,
}: Step4RecapRecommendationProps) {
  const { cutoffs } = guttmanPreview.thresholdsUsed

  return (
    <div className="space-y-6">
      {/* Header Rekap */}
      <div className="border-b border-[#BDD8E9]/40 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-bold text-[#4E8EA2] uppercase tracking-wider">
            Ringkasan Hasil Skrining
          </span>
          <h3 className="text-xl font-extrabold text-[#001D39]">
            {guttmanPreview.summaryTitle}
          </h3>
          <p className="text-xs text-[#49769F] mt-0.5">
            Siswa: <strong className="text-[#001D39]">{studentName}</strong> (
            {studentClass})
          </p>
        </div>

        <Badge
          className="text-xs sm:text-sm px-4 py-1.5 self-start sm:self-auto"
          variant={
            guttmanPreview.riskLevel === 'Tinggi'
              ? 'destructive'
              : guttmanPreview.riskLevel === 'Sedang'
                ? 'warning'
                : 'success'
          }
        >
          {guttmanPreview.categoryLabel}
        </Badge>
      </div>

      {/* Disclaimer Bukan Diagnosis */}
      <div className="p-4 rounded-2xl bg-[#f0f7fc] border border-[#7BBDE8] flex items-start gap-2.5 text-xs text-[#001D39]">
        <ShieldAlert className="h-4 w-4 text-[#0A4174] shrink-0 mt-0.5" />
        <span>
          <strong>Disclaimer Skrining:</strong> Instrumen ini merupakan alat
          bantu skrining awal, <strong>bukan diagnosis klinis</strong>. Hasil
          menunjukkan perlu atau tidaknya asesmen lanjutan oleh psikolog,
          terapis, atau guru pendidikan khusus.
        </span>
      </div>

      {/* Tabel Ringkasan Skor */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#BDD8E9] space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h4 className="text-sm font-bold text-[#001D39]">
            Tabel Ringkasan Skor Siswa
          </h4>
          <span className="text-[11px] text-[#49769F]">
            Ketentuan skor: 0–{cutoffs.monitoringMin - 1} Tidak terindikasi •{' '}
            {cutoffs.monitoringMin}–{cutoffs.atRiskMin - 1} Perlu pemantauan •{' '}
            {cutoffs.atRiskMin}–10 Berisiko
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-[#001D39]">
            <thead>
              <tr className="border-b border-[#BDD8E9] text-[#49769F] uppercase tracking-wider text-[10px]">
                <th className="py-2.5 pr-3 font-bold">Bidang</th>
                <th className="py-2.5 pr-3 font-bold">
                  Jumlah Tanda Tampak (0–10)
                </th>
                <th className="py-2.5 pr-3 font-bold">
                  Tanda Terberat yang Tampak
                </th>
                <th className="py-2.5 pr-3 font-bold">Urutan Konsisten</th>
                <th className="py-2.5 font-bold">Kategori Hasil</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#BDD8E9]/40">
              {guttmanPreview.domainResults.map((dom) => {
                const highestItemObj = dom.highestVisibleOrder
                  ? dom.items.find((it) => it.order === dom.highestVisibleOrder)
                  : null
                return (
                  <tr key={dom.domain}>
                    <td className="py-3 pr-3 font-bold text-[#0A4174]">
                      {dom.domainName}
                    </td>
                    <td className="py-3 pr-3 font-black text-base">
                      {dom.totalVisible} / 10
                    </td>
                    <td className="py-3 pr-3 font-semibold">
                      {highestItemObj
                        ? `Tanda #${highestItemObj.order} — ${highestItemObj.signObserved}`
                        : '-'}
                    </td>
                    <td className="py-3 pr-3">
                      {dom.isSequential ? (
                        <span className="inline-flex items-center gap-1 text-emerald-700 font-bold">
                          <CheckCircle2 className="h-3.5 w-3.5" /> Ya (Konsisten)
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-amber-700 font-bold">
                          <AlertTriangle className="h-3.5 w-3.5" /> Tidak
                          (Melompat)
                        </span>
                      )}
                    </td>
                    <td className="py-3">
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

        {dailyIndication && (
          <div className="pt-2 border-t border-[#BDD8E9]/40 text-xs">
            <span className="font-bold text-[#49769F]">
              Catatan Pengamatan Guru:
            </span>{' '}
            <span className="text-[#001D39]">{dailyIndication}</span>
          </div>
        )}
      </div>

      {/* Tombol Simpan & Cetak */}
      <div className="pt-4 border-t border-[#BDD8E9]/40 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs text-[#49769F]">
          {savedScreeningId
            ? '✓ Data skrining berhasil disimpan ke profil siswa.'
            : 'Simpan hasil skrining agar masuk ke profil siswa dan dapat dicetak sebagai kartu hasil resmi.'}
        </p>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          {!savedScreeningId ? (
            <Button
              onClick={onSave}
              disabled={isSubmitting}
              className="w-full sm:w-auto bg-[#0A4174] hover:bg-[#001D39] text-white rounded-full px-6"
            >
              {isSubmitting ? 'Menyimpan...' : 'Simpan Hasil Skrining'}
            </Button>
          ) : (
            <Button
              onClick={onPrint}
              className="w-full sm:w-auto bg-emerald-700 hover:bg-emerald-800 text-white rounded-full px-6 flex items-center gap-2"
            >
              <Printer className="h-4 w-4" />
              Cetak / Unduh Kartu Hasil PDF
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

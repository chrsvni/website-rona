'use client'

import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ClipboardCheck,
  Info,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import type { GuttmanScreeningResult } from '@/lib/guttman-instrument'

interface Step3BehaviorObservationProps {
  guttmanPreview: GuttmanScreeningResult
  dailyIndication: string
  setDailyIndication: (val: string) => void
  dailyGeneralNote: string
  setDailyGeneralNote: (val: string) => void
  onBackToSession1: () => void
}

export function Step3BehaviorObservation({
  guttmanPreview,
  dailyIndication,
  setDailyIndication,
  dailyGeneralNote,
  setDailyGeneralNote,
  onBackToSession1,
}: Step3BehaviorObservationProps) {
  return (
    <div className="space-y-6">
      <div className="border-b border-[#BDD8E9]/40 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#4E8EA2]">
            Evaluasi Otomatis Sistem
          </span>
          <h3 className="text-lg font-bold text-[#001D39]">
            Hasil Pengamatan Tanda Kesulitan Belajar
          </h3>
          <p className="text-xs text-[#49769F]">
            Setiap tanda dihitung otomatis dari catatan tugas siswa: bernilai{' '}
            <strong>1 (Tampak)</strong> bila melewati batas ketentuan, atau{' '}
            <strong>0 (Tidak Tampak)</strong>.
          </p>
        </div>

        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={onBackToSession1}
          className="rounded-full text-xs self-start sm:self-auto"
        >
          <ArrowLeft className="h-3.5 w-3.5 mr-1" />
          Ubah Catatan Tugas
        </Button>
      </div>

      {/* Daftar Tanda per Bidang */}
      <div className="space-y-6">
        {guttmanPreview.domainResults.map((dom) => {
          const highestItemObj = dom.highestVisibleOrder
            ? dom.items.find((it) => it.order === dom.highestVisibleOrder)
            : null

          return (
            <div
              key={dom.domain}
              className="p-4 sm:p-5 rounded-3xl bg-white/85 border border-[#BDD8E9] space-y-4 shadow-sm"
            >
              {/* Header Bidang & Ringkasan */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-[#BDD8E9]/50">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge
                    variant={
                      dom.domain === 'DISLEKSIA'
                        ? 'disleksia'
                        : dom.domain === 'DISGRAFIA'
                          ? 'disgrafia'
                          : 'diskalkulia'
                    }
                  >
                    {dom.domainName}
                  </Badge>
                  <span className="text-sm font-extrabold text-[#001D39]">
                    Skor: {dom.totalVisible} / 10
                  </span>
                  <span className="text-xs text-[#49769F]">
                    • Tanda terberat:{' '}
                    <strong className="text-[#0A4174]">
                      {highestItemObj
                        ? `Tanda #${highestItemObj.order} (${highestItemObj.signObserved})`
                        : 'Tidak ada'}
                    </strong>
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant={dom.isSequential ? 'success' : 'warning'}>
                    {dom.isSequential
                      ? 'Urutan Kesulitan Konsisten'
                      : 'Urutan Melompat (Perlu Cek Ulang)'}
                  </Badge>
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
                </div>
              </div>

              {/* Strip Visual 10 Tanda */}
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold text-[#49769F] block">
                  Sebaran Tanda dari yang Paling Umum (#1) ke Paling Berat (#10):
                </span>
                <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5">
                  {dom.items.map((item) => {
                    const isGap = dom.gapItems.includes(item.code)
                    const isJump = dom.jumpItems.includes(item.code)
                    return (
                      <div
                        key={item.code}
                        title={`Tanda #${item.order}: ${item.signObserved} (${item.visible === 1 ? 'Tampak' : 'Tidak Tampak'})`}
                        className={`p-2 rounded-xl border text-center transition-all ${
                          item.visible === 1
                            ? isJump
                              ? 'bg-amber-100 border-amber-400 text-amber-900'
                              : 'bg-[#0A4174] border-[#0A4174] text-white'
                            : isGap
                              ? 'bg-rose-50 border-rose-300 border-dashed text-rose-700'
                              : 'bg-[#f4f8fb] border-[#BDD8E9] text-[#49769F]'
                        }`}
                      >
                        <span className="block text-[10px] font-bold">
                          #{item.order}
                        </span>
                        <span className="block text-sm font-black mt-0.5">
                          {item.visible}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Peringatan Urutan Melompat */}
              {!dom.isSequential && (
                <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-300 text-xs text-amber-950 flex items-start gap-2.5">
                  <AlertTriangle className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="font-bold">
                      Urutan Tanda Kesulitan Tidak Konsisten ({dom.domainName})
                    </p>
                    <p className="leading-relaxed">
                      Tanda kesulitan yang lebih berat tampak pada siswa,
                      sementara tanda yang lebih ringan belum terlihat. Periksa
                      ulang kondisi pelaksanaan tugas (apakah siswa kelelahan,
                      cemas, atau instruksi kurang dipahami).
                    </p>
                  </div>
                </div>
              )}

              {/* Tabel 10 Tanda */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-[#001D39]">
                  <thead>
                    <tr className="border-b border-[#BDD8E9] text-[#49769F] uppercase tracking-wider text-[10px]">
                      <th className="py-2 pr-3 font-bold">No.</th>
                      <th className="py-2 pr-3 font-bold">Tanda yang Diamati</th>
                      <th className="py-2 pr-3 font-bold">Dari Tugas</th>
                      <th className="py-2 pr-3 font-bold">Batas Ketentuan</th>
                      <th className="py-2 pr-3 font-bold">Catatan Tugas</th>
                      <th className="py-2 font-bold text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#BDD8E9]/40">
                    {dom.items.map((item) => {
                      const sourceTaskOrder = 11 - item.order
                      return (
                        <tr
                          key={item.code}
                          className={
                            item.visible === 1 ? 'bg-amber-50/40' : 'bg-white'
                          }
                        >
                          <td className="py-2.5 pr-3 font-extrabold text-[#0A4174] whitespace-nowrap">
                            #{item.order}
                          </td>
                          <td className="py-2.5 pr-3 font-medium">
                            {item.signObserved}
                          </td>
                          <td className="py-2.5 pr-3 text-[11px] text-[#49769F] whitespace-nowrap">
                            Tugas {sourceTaskOrder}
                          </td>
                          <td className="py-2.5 pr-3 text-[11px] text-[#49769F]">
                            {item.ruleDescription.replaceAll('*', '')}
                          </td>
                          <td className="py-2.5 pr-3 text-[11px]">
                            <span className="font-medium text-[#001D39]">
                              {item.observedSummary}
                            </span>
                            {item.matchedReasons.length > 0 && (
                              <span className="block text-[10px] font-semibold text-rose-700">
                                Terpenuhi: {item.matchedReasons.join(' & ')}
                              </span>
                            )}
                          </td>
                          <td className="py-2.5 text-right whitespace-nowrap">
                            {item.visible === 1 ? (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-rose-100 text-rose-800 border border-rose-200">
                                <ClipboardCheck className="h-3 w-3" /> Tampak
                                (1)
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                                <CheckCircle2 className="h-3 w-3" /> Tidak (0)
                              </span>
                            )}
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )
        })}
      </div>

      {/* Catatan Pengamatan */}
      <div className="p-5 rounded-2xl bg-[#f4f9fd] border border-[#BDD8E9] space-y-4">
        <div className="flex items-start gap-2">
          <Info className="h-4 w-4 text-[#0A4174] shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm font-bold text-[#001D39]">
              Catatan Pengamatan Pelaksanaan
            </h4>
            <p className="text-xs text-[#49769F]">
              Catat perilaku yang tampak selama siswa mengerjakan tugas
              (genggaman pensil, kelelahan, menghitung pakai jari, rasa cemas,
              dan sebagainya).
            </p>
          </div>
        </div>

        <div className="space-y-1.5">
          <Label className="text-xs font-bold text-[#001D39]">
            Catatan Pengamatan Guru
          </Label>
          <Textarea
            placeholder="Contoh: Siswa memegang pensil terlalu erat, cepat mengeluh lelah saat menyalin kalimat, masih mengandalkan jari saat berhitung, atau tampak cemas saat membaca nyaring..."
            rows={3}
            value={dailyIndication}
            onChange={(e) => setDailyIndication(e.target.value)}
            className="bg-white text-xs"
          />
        </div>

        <div className="space-y-1.5">
          <Label className="text-xs font-bold text-[#001D39]">
            Kelebihan, Minat Belajar &amp; Catatan Tambahan Siswa (Opsional)
          </Label>
          <Textarea
            placeholder="Contoh: Siswa sangat antusias menjawab pertanyaan lisan dan cepat memahami cerita saat dibacakan guru..."
            rows={2}
            value={dailyGeneralNote}
            onChange={(e) => setDailyGeneralNote(e.target.value)}
            className="bg-white text-xs"
          />
        </div>
      </div>
    </div>
  )
}

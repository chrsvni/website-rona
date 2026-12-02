import { ShieldAlert } from 'lucide-react'
import type { ScreeningDetailItem } from './types'

interface HasilRekomendasiRencanaProps {
  screening: ScreeningDetailItem
}

export function HasilRekomendasiRencana({
  screening,
}: HasilRekomendasiRencanaProps) {
  return (
    <>
      {/* DISCLAIMER SKRINING */}
      <div className="p-3.5 rounded-xl border border-[#7BBDE8]/70 bg-[#f0f7fc] text-[11px] text-[#001D39] flex items-start gap-2">
        <ShieldAlert className="h-4 w-4 text-[#0A4174] shrink-0 mt-0.5" />
        <span>
          <strong>Catatan Penting:</strong> Hasil ini merupakan alat bantu
          skrining awal, <strong>bukan diagnosis</strong>. Hasil hanya
          menunjukkan perlu atau tidaknya asesmen lanjutan oleh psikolog,
          terapis, atau guru pendidikan khusus.
        </span>
      </div>

      {/* CATATAN PENGAMATAN & KELEBIHAN SISWA */}
      {(screening.dailyIndication || screening.dailyGeneralNote) && (
        <div className="space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#0A4174]">
            2. Catatan Pengamatan Pelaksanaan &amp; Tambahan
          </h3>
          <div className="p-4 rounded-xl border border-[#BDD8E9]/70 bg-[#fcfdff] space-y-2 text-xs text-[#49769F]">
            {screening.dailyIndication && (
              <div>
                <span className="font-bold text-[#001D39]">
                  Catatan Pengamatan Pelaksanaan:
                </span>
                <p className="text-[#001D39] mt-0.5">
                  {screening.dailyIndication}
                </p>
              </div>
            )}
            {screening.dailyGeneralNote && (
              <div>
                <span className="font-bold text-[#001D39]">
                  Kelebihan &amp; Catatan Tambahan Siswa:
                </span>
                <p className="text-[#001D39] mt-0.5">
                  {screening.dailyGeneralNote}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}

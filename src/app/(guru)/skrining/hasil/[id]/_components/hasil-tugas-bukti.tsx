import { CheckCircle2 } from 'lucide-react'
import type { PrerequisiteCheck } from '@/lib/guttman-instrument'
import type { ScreeningDetailItem } from './types'

interface HasilTugasBuktiProps {
  screening: ScreeningDetailItem
}

function parsePrerequisites(raw?: string | null): PrerequisiteCheck | null {
  if (!raw) return null
  try {
    return JSON.parse(raw) as PrerequisiteCheck
  } catch {
    return null
  }
}

export function HasilTugasBukti({ screening }: HasilTugasBuktiProps) {
  const prereq = parsePrerequisites(screening.prerequisiteData)

  return (
    <div className="space-y-2">
      <h3 className="text-xs font-bold uppercase tracking-wider text-[#0A4174]">
        1. Kesiapan &amp; Pelaksanaan Tugas Siswa
      </h3>
      <div className="p-4 rounded-xl border border-[#BDD8E9]/70 bg-white space-y-3 text-xs">
        <p className="font-bold text-[#001D39]">
          Tugas Skrining: {screening.taskName || '-'}
        </p>

        {prereq && (
          <div className="p-3 rounded-lg bg-[#f4f9fd] border border-[#BDD8E9]/50 space-y-1.5">
            <span className="font-bold text-[#0A4174] text-[11px] block">
              Kesiapan Sebelum Mulai:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px]">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                Penglihatan &amp; pendengaran normal:{' '}
                <strong>{prereq.normalVisionHearing ? 'Ya' : 'Tidak'}</strong>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                Pembelajaran memadai:{' '}
                <strong>{prereq.adequateInstruction ? 'Ya' : 'Tidak'}</strong>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                Bahasa pengantar bukan hambatan:{' '}
                <strong>{prereq.noLanguageBarrier ? 'Ya' : 'Tidak'}</strong>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                Perlengkapan siap:{' '}
                <strong>{prereq.toolsReady ? 'Ya' : 'Belum lengkap'}</strong>
              </span>
            </div>
            {prereq.note && (
              <p className="text-[11px] text-[#49769F] pt-1">
                Catatan kondisi awal: {prereq.note}
              </p>
            )}
          </div>
        )}

        <p className="text-[#001D39] leading-relaxed">
          <strong className="text-[#49769F]">
            Catatan Pelaksanaan &amp; Lembar Kerja:
          </strong>{' '}
          {screening.taskProofNotes || '-'}
        </p>
        {screening.taskProofUrl && (
          <p className="text-[11px] text-[#0A4174]">
            Tautan Lampiran:{' '}
            <span className="underline">{screening.taskProofUrl}</span>
          </p>
        )}
      </div>
    </div>
  )
}

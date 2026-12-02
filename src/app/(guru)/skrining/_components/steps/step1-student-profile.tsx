import Link from 'next/link'
import { User, Check, ShieldAlert, CheckSquare } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import type { PrerequisiteCheck, StudentData } from '../types'

interface Step1StudentProfileProps {
  students: StudentData[]
  selectedStudentId: string
  onSelectStudent: (id: string) => void
  prerequisites: PrerequisiteCheck
  setPrerequisites: React.Dispatch<React.SetStateAction<PrerequisiteCheck>>
}

const PREREQ_ITEMS: Array<{
  key: keyof Omit<PrerequisiteCheck, 'note'>
  title: string
  description: string
  required: boolean
}> = [
  {
    key: 'normalVisionHearing',
    title: 'Penglihatan & pendengaran siswa normal',
    description:
      'Pastikan siswa tidak memiliki gangguan penglihatan atau pendengaran yang belum terkoreksi sebelum tes.',
    required: true,
  },
  {
    key: 'adequateInstruction',
    title: 'Siswa sudah mendapat pembelajaran yang memadai',
    description:
      'Materi dasar membaca/menulis/berhitung kelas 2–3 sudah pernah diajarkan sebelumnya.',
    required: true,
  },
  {
    key: 'noLanguageBarrier',
    title: 'Bahasa pengantar bukan hambatan',
    description:
      'Siswa memahami instruksi lisan dalam bahasa pengantar yang digunakan guru.',
    required: true,
  },
  {
    key: 'toolsReady',
    title: 'Perlengkapan siap (stopwatch, pensil, kertas bergaris, kartu soal)',
    description:
      'Tersedia stopwatch bawaan Rona serta kartu soal cetak atau tampilan layar.',
    required: false,
  },
]

export function Step1StudentProfile({
  students,
  selectedStudentId,
  onSelectStudent,
  prerequisites,
  setPrerequisites,
}: Step1StudentProfileProps) {
  const selectedStudent = students.find((s) => s.id === selectedStudentId)

  function togglePrereq(key: keyof Omit<PrerequisiteCheck, 'note'>) {
    setPrerequisites((prev) => ({
      ...prev,
      [key]: !prev[key],
    }))
  }

  return (
    <div className="space-y-6">
      <div className="border-b border-[#BDD8E9]/40 pb-4">
        <h3 className="text-lg font-bold text-[#001D39]">
          Langkah 1: Identitas Siswa &amp; Kesiapan Sebelum Mulai
        </h3>
        <p className="text-xs text-[#49769F]">
          Pilih siswa kelas 2–3 yang akan didampingi secara individual (±10–15
          menit per bidang) dan pastikan kesiapan dasar sebelum mulai.
        </p>
      </div>

      {/* Catatan Penting */}
      <div className="p-4 rounded-2xl bg-[#e8f3fa] border border-[#7BBDE8]/60 flex items-start gap-3 text-xs text-[#001D39]">
        <ShieldAlert className="h-4 w-4 text-[#0A4174] shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-bold text-[#0A4174]">Catatan Penting</p>
          <p className="leading-relaxed text-[#001D39]/90">
            Ini adalah <strong>alat bantu skrining, bukan diagnosis</strong>.
            Pelaksanaan berjalan dua tahap: pertama guru mendampingi siswa
            mengerjakan tugas dan mencatat hasilnya, lalu sistem menghitung
            daftar tanda kesulitan secara otomatis.
          </p>
        </div>
      </div>

      {/* List Pilihan Siswa */}
      <div className="space-y-2.5">
        <h4 className="text-xs font-bold uppercase tracking-wider text-[#0A4174]">
          1. Pilih Siswa
        </h4>
        {students.length === 0 ? (
          <div className="py-10 text-center space-y-3 glass-card rounded-2xl border border-dashed border-[#BDD8E9]">
            <User className="h-10 w-10 text-[#BDD8E9] mx-auto" />
            <h4 className="text-sm font-bold text-[#001D39]">
              Belum Ada Data Siswa
            </h4>
            <p className="text-xs text-[#49769F] max-w-sm mx-auto">
              Belum ada murid yang terdaftar di kelas perwalian Anda. Silakan
              daftarkan murid terlebih dahulu melalui menu Data Siswa.
            </p>
            <Link href="/siswa">
              <Button
                size="sm"
                className="bg-[#0A4174] hover:bg-[#001D39] text-white rounded-full px-4 text-xs font-semibold mt-2"
              >
                Buka Manajemen Siswa
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {students.map((st) => {
              const isSelected = st.id === selectedStudentId
              return (
                <div
                  key={st.id}
                  onClick={() => onSelectStudent(st.id)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    isSelected
                      ? 'border-[#0A4174] bg-[#e8f3fa] shadow-md ring-2 ring-[#7BBDE8]/40'
                      : 'border-[#BDD8E9]/60 bg-white/70 hover:bg-white hover:border-[#4E8EA2]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="h-9 w-9 rounded-full bg-[#0A4174] text-white flex items-center justify-center font-bold text-xs">
                        {st.name.charAt(0)}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-[#001D39]">
                          {st.name}
                        </h4>
                        <p className="text-[11px] text-[#49769F]">
                          {st.className}
                        </p>
                      </div>
                    </div>
                    {isSelected && (
                      <div className="h-5 w-5 rounded-full bg-[#0A4174] text-white flex items-center justify-center">
                        <Check className="h-3 w-3" />
                      </div>
                    )}
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-[#BDD8E9]/40 text-[11px] text-[#49769F]">
                    <p>Wali: {st.parentName || 'Belum terdata'}</p>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Detail Siswa Terpilih */}
      {selectedStudent && (
        <div className="bg-[#f0f7fc] p-4 rounded-2xl border border-[#BDD8E9]/60 text-xs text-[#001D39] space-y-1">
          <span className="font-bold text-[#0A4174] flex items-center gap-1.5">
            <User className="h-3.5 w-3.5" /> Siswa Terpilih untuk Skrining:
          </span>
          <p>
            <strong>{selectedStudent.name}</strong> ({selectedStudent.gender},{' '}
            {selectedStudent.age || 8} tahun) - {selectedStudent.className}
          </p>
          <p className="text-[#49769F]">
            Catatan Awal: {selectedStudent.notes || 'Belum ada catatan khusus.'}
          </p>
        </div>
      )}

      {/* Konfirmasi Kesiapan */}
      <div className="space-y-3 pt-2">
        <h4 className="text-xs font-bold uppercase tracking-wider text-[#0A4174] flex items-center gap-1.5">
          <CheckSquare className="h-3.5 w-3.5" /> 2. Cek Kesiapan Sebelum Mulai
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {PREREQ_ITEMS.map((item) => {
            const checked = Boolean(prerequisites[item.key])
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => togglePrereq(item.key)}
                className={`p-3.5 rounded-2xl border text-left transition-all flex items-start gap-3 ${
                  checked
                    ? 'bg-emerald-50/70 border-emerald-300 text-[#001D39]'
                    : 'bg-white/80 border-[#BDD8E9] text-[#49769F]'
                }`}
              >
                <div
                  className={`mt-0.5 h-5 w-5 rounded-md flex items-center justify-center border shrink-0 ${
                    checked
                      ? 'bg-emerald-600 border-emerald-600 text-white'
                      : 'bg-white border-[#BDD8E9]'
                  }`}
                >
                  {checked && <Check className="h-3.5 w-3.5" />}
                </div>
                <div className="space-y-0.5">
                  <p className="text-xs font-bold text-[#001D39]">
                    {item.title}{' '}
                    {item.required && (
                      <span className="text-rose-600">*</span>
                    )}
                  </p>
                  <p className="text-[11px] text-[#49769F] leading-snug">
                    {item.description}
                  </p>
                </div>
              </button>
            )
          })}
        </div>

        <Input
          placeholder="Catatan kondisi awal siswa (mis. memakai kacamata, suasana kelas tenang)..."
          value={prerequisites.note || ''}
          onChange={(e) =>
            setPrerequisites((prev) => ({ ...prev, note: e.target.value }))
          }
          className="text-xs bg-white/80"
        />
      </div>
    </div>
  )
}

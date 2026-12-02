import type {
  DomainCode,
  PrerequisiteCheck,
  ScreeningCategory,
} from '@/lib/guttman-instrument'

export type { ScreeningCategory, DomainCode, PrerequisiteCheck }

export interface StudentData {
  id: string
  name: string
  className: string
  gender: string
  age?: number | null
  parentName?: string | null
  notes?: string | null
}

export const DEFAULT_PREREQUISITES: PrerequisiteCheck = {
  normalVisionHearing: true,
  adequateInstruction: true,
  noLanguageBarrier: true,
  toolsReady: true,
  note: '',
}

export const STEPS_HEADER = [
  { num: 1, title: 'Pilih Siswa & Kesiapan' },
  { num: 2, title: 'Tugas Siswa' },
  { num: 3, title: 'Hasil Pengamatan' },
  { num: 4, title: 'Ringkasan Skor' },
]

export const CATEGORY_OPTIONS: {
  label: string
  subtitle: string
  value: ScreeningCategory
}[] = [
  {
    label: 'Disleksia (Membaca)',
    subtitle: '10 Tugas Membaca',
    value: 'DISLEKSIA',
  },
  {
    label: 'Disgrafia (Menulis)',
    subtitle: '10 Tugas Menulis',
    value: 'DISGRAFIA',
  },
  {
    label: 'Diskalkulia (Berhitung)',
    subtitle: '10 Tugas Berhitung',
    value: 'DISKALKULIA',
  },
  {
    label: 'Semua 3 Kemampuan',
    subtitle: 'Membaca, Menulis & Berhitung',
    value: 'KOMPREHENSIF',
  },
]

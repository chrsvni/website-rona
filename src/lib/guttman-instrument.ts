export type DomainCode = 'DISLEKSIA' | 'DISGRAFIA' | 'DISKALKULIA'
export type ScreeningCategory = DomainCode | 'KOMPREHENSIF'

export type TaskCode =
  | 'TA1'
  | 'TA2'
  | 'TA3'
  | 'TA4'
  | 'TA5'
  | 'TA6'
  | 'TA7'
  | 'TA8'
  | 'TA9'
  | 'TA10'
  | 'TB1'
  | 'TB2'
  | 'TB3'
  | 'TB4'
  | 'TB5'
  | 'TB6'
  | 'TB7'
  | 'TB8'
  | 'TB9'
  | 'TB10'
  | 'TC1'
  | 'TC2'
  | 'TC3'
  | 'TC4'
  | 'TC5'
  | 'TC6'
  | 'TC7'
  | 'TC8'
  | 'TC9'
  | 'TC10'

export type ChecklistCode =
  | 'BA1'
  | 'BA2'
  | 'BA3'
  | 'BA4'
  | 'BA5'
  | 'BA6'
  | 'BA7'
  | 'BA8'
  | 'BA9'
  | 'BA10'
  | 'BB1'
  | 'BB2'
  | 'BB3'
  | 'BB4'
  | 'BB5'
  | 'BB6'
  | 'BB7'
  | 'BB8'
  | 'BB9'
  | 'BB10'
  | 'BC1'
  | 'BC2'
  | 'BC3'
  | 'BC4'
  | 'BC5'
  | 'BC6'
  | 'BC7'
  | 'BC8'
  | 'BC9'
  | 'BC10'

export type RiskLevel = 'Rendah' | 'Sedang' | 'Tinggi'

export interface PrerequisiteCheck {
  normalVisionHearing: boolean
  adequateInstruction: boolean
  noLanguageBarrier: boolean
  toolsReady: boolean
  note?: string
}

export interface TaskFieldDef {
  key: string
  label: string
  type: 'number' | 'boolean'
  min?: number
  max?: number
  defaultValue: number | boolean
  helperText?: string
  hasStopwatch?: boolean
  countdownSeconds?: number
}

export interface TaskDefinition {
  code: TaskCode
  order: number // 1..10 (termudah -> tersulit)
  domain: DomainCode
  sayToStudent: string
  materialSummary: string
  stimulusTitle?: string
  stimulusItems?: string[]
  stimulusGrid?: string[][]
  stimulusStoryText?: string
  answerKeyNote?: string
  fields: TaskFieldDef[]
  targetChecklistCode: ChecklistCode
}

export interface ChecklistDefinition {
  code: ChecklistCode
  order: number // 1..10 (paling umum -> paling berat)
  domain: DomainCode
  signObserved: string
  sourceTaskCode: TaskCode
  basis: string
  basisDetail: string
}

export interface ThresholdRuleValue {
  minErrors?: number
  maxSeconds?: number
  minSentences?: number
  minUntidy?: number
  isTemporaryTime?: boolean
}

export interface CategoryCutoffs {
  monitoringMin: number
  atRiskMin: number
}

export interface GuttmanThresholdsConfig {
  rules: Record<ChecklistCode, ThresholdRuleValue>
  cutoffs: CategoryCutoffs
}

export type TaskInputRecord = Record<string, Record<string, number | boolean>>

export interface ChecklistItemEvaluation {
  code: ChecklistCode
  order: number
  domain: DomainCode
  signObserved: string
  sourceTaskCode: TaskCode
  basis: string
  ruleDescription: string
  observedSummary: string
  visible: 0 | 1
  matchedReasons: string[]
}

export interface DomainGuttmanEvaluation {
  domain: DomainCode
  domainName: string
  domainShortCode: 'BA' | 'BB' | 'BC'
  items: ChecklistItemEvaluation[]
  totalVisible: number
  maxScore: 10
  percentageScore: number
  highestVisibleOrder: number | null
  highestVisibleCode: ChecklistCode | null
  isSequential: boolean
  sequenceErrors: number
  gapItems: ChecklistCode[]
  jumpItems: ChecklistCode[]
  categoryLabel: string
  riskLevel: RiskLevel
}

export interface GuttmanScreeningResult {
  instrumentVersion: 'GUTTMAN_V1'
  category: ScreeningCategory
  totalScore: number
  maxScore: number
  percentageScore: number
  riskLevel: RiskLevel
  categoryLabel: string
  highestVisibleItem: string
  isSequential: boolean
  summaryTitle: string
  domainResults: DomainGuttmanEvaluation[]
  thresholdsUsed: GuttmanThresholdsConfig
}

export const DOMAIN_META: Record<
  DomainCode,
  {
    name: string
    shortLabel: string
    checklistPrefix: 'BA' | 'BB' | 'BC'
    taskPrefix: 'TA' | 'TB' | 'TC'
    duration: string
    materials: string[]
  }
> = {
  DISLEKSIA: {
    name: 'Disleksia (Membaca)',
    shortLabel: 'Disleksia',
    checklistPrefix: 'BA',
    taskPrefix: 'TA',
    duration: '10–15 Menit',
    materials: [
      'Stopwatch',
      'Kartu huruf cetak besar (a, m, s, b, d, p, k, n, t, g; pasangan b–d, p–q, m–n)',
      'Kartu kata pendek, kata panjang, kata karangan, & deretan angka 4×5',
      'Lembar teks bacaan cerita Mimi (38 kata)',
    ],
  },
  DISGRAFIA: {
    name: 'Disgrafia (Menulis)',
    shortLabel: 'Disgrafia',
    checklistPrefix: 'BB',
    taskPrefix: 'TB',
    duration: '10–15 Menit',
    materials: [
      'Stopwatch (termasuk penghitung 5 menit untuk tugas menulis bebas)',
      'Pensil standar (HB/2B) dan penghapus',
      'Kertas bergaris dan kartu gambar/kata',
      'Papan tulis berjarak ± 3 meter',
    ],
  },
  DISKALKULIA: {
    name: 'Diskalkulia (Berhitung)',
    shortLabel: 'Diskalkulia',
    checklistPrefix: 'BC',
    taskPrefix: 'TC',
    duration: '10–15 Menit',
    materials: [
      'Stopwatch',
      '10 buah balok hitung konkret',
      'Kartu angka (1–100) & lembar soal hitung',
      'Pensil dan kertas buram untuk hitung bersusun',
    ],
  },
}

export const READING_STORY_TEXT =
  'Rani punya kucing kecil bernama Mimi. Setiap pagi Mimi menunggu di dekat pintu dapur. Rani memberi Mimi susu dan ikan kecil. Setelah makan, Mimi tidur di bawah pohon mangga di halaman. Sore hari, Mimi bermain kejar-kejaran dengan kupu-kupu.'

export const BASIS_REFERENCES: Record<string, string> = {
  DSM: 'American Psychiatric Association (2022) — DSM-5-TR (Specific Learning Disorder)',
  Sh: 'Shaywitz, S. (2003) — Overcoming Dyslexia',
  Sn: 'Snowling, Hulme, & Nation (2020) — Defining and Understanding Dyslexia',
  Ly: 'Lyon, Shaywitz, & Shaywitz (2003) — A Definition of Dyslexia',
  BW: 'Berninger & Wolf (2009) — Teaching Students with Dyslexia and Dysgraphia',
  Ge: 'Geary, D. C. (2004) — Mathematics and Learning Disabilities',
  La: 'Landerl, Bevan, & Butterworth (2004) — Developmental Dyscalculia',
  Bu: 'Butterworth, B. (2003) — Dyscalculia Screener',
}

export const GUTTMAN_TASKS: TaskDefinition[] = [
  // ==================== 3A. DISLEKSIA (TA1 - TA10) ====================
  {
    code: 'TA1',
    order: 1,
    domain: 'DISLEKSIA',
    sayToStudent: '“Tunjuk huruf ini. Sebut namanya atau bunyinya.”',
    materialSummary: 'Kartu huruf: a, m, s, b, d, p, k, n, t, g',
    stimulusTitle: 'Kartu Huruf (TA1)',
    stimulusItems: ['a', 'm', 's', 'b', 'd', 'p', 'k', 'n', 't', 'g'],
    fields: [
      {
        key: 'wrongCount',
        label: 'Salah (0–10)',
        type: 'number',
        min: 0,
        max: 10,
        defaultValue: 0,
        helperText: 'Jumlah huruf yang salah disebut nama/bunyinya.',
      },
    ],
    targetChecklistCode: 'BA10',
  },
  {
    code: 'TA2',
    order: 2,
    domain: 'DISLEKSIA',
    sayToStudent: '“Aku sebut huruf. Tunjuk huruf itu.”',
    materialSummary: 'Sebut: b, d, p, q, m, n. Kartu: pasangan b–d, p–q, m–n',
    stimulusTitle: 'Kartu Pasangan Huruf Mirip (TA2)',
    stimulusItems: ['b — d', 'p — q', 'm — n'],
    answerKeyNote: 'Guru menyebut satu per satu secara acak: b, d, p, q, m, n (6 kali).',
    fields: [
      {
        key: 'wrongCount',
        label: 'Salah (0–6)',
        type: 'number',
        min: 0,
        max: 6,
        defaultValue: 0,
        helperText: 'Jumlah huruf yang tertukar/salah ditunjuk.',
      },
    ],
    targetChecklistCode: 'BA9',
  },
  {
    code: 'TA3',
    order: 3,
    domain: 'DISLEKSIA',
    sayToStudent: '“Tepuk tangan sebanyak suku katanya.”',
    materialSummary:
      'Kata: buku, sepatu, kelapa, semangka, kupu-kupu (benar: 2, 3, 3, 3, 4)',
    stimulusTitle: 'Daftar Kata Suku Kata (TA3)',
    stimulusItems: ['buku', 'sepatu', 'kelapa', 'semangka', 'kupu-kupu'],
    answerKeyNote: 'Jawaban benar: buku (2), sepatu (3), kelapa (3), semangka (3), kupu-kupu (4).',
    fields: [
      {
        key: 'wrongCount',
        label: 'Salah (0–5)',
        type: 'number',
        min: 0,
        max: 5,
        defaultValue: 0,
        helperText: 'Jumlah kata yang salah dipecah jumlah tepukannya.',
      },
    ],
    targetChecklistCode: 'BA8',
  },
  {
    code: 'TA4',
    order: 4,
    domain: 'DISLEKSIA',
    sayToStudent: '“Apa bunyi pertama kata ini?”',
    materialSummary: 'Kata (diucapkan guru): kaki, meja, sapu, roti, dasi',
    stimulusTitle: 'Kata Lisan Guru (TA4)',
    stimulusItems: ['kaki (/k/)', 'meja (/m/)', 'sapu (/s/)', 'roti (/r/)', 'dasi (/d/)'],
    answerKeyNote: 'Diucapkan guru tanpa menunjukkan tulisan. Catat bila salah menyebut bunyi awal.',
    fields: [
      {
        key: 'wrongCount',
        label: 'Salah (0–5)',
        type: 'number',
        min: 0,
        max: 5,
        defaultValue: 0,
        helperText: 'Jumlah kata yang salah bunyi pertamanya.',
      },
    ],
    targetChecklistCode: 'BA7',
  },
  {
    code: 'TA5',
    order: 5,
    domain: 'DISLEKSIA',
    sayToStudent: '“Baca dengan suara keras.”',
    materialSummary:
      'Kartu kata: bola, sapi, kaki, mata, buku, topi, roti, lampu',
    stimulusTitle: 'Kartu Kata Pendek (TA5)',
    stimulusItems: ['bola', 'sapi', 'kaki', 'mata', 'buku', 'topi', 'roti', 'lampu'],
    fields: [
      {
        key: 'wrongCount',
        label: 'Salah (0–8)',
        type: 'number',
        min: 0,
        max: 8,
        defaultValue: 0,
        helperText: 'Jumlah kata yang salah dibaca (huruf hilang/bertambah/berganti).',
      },
      {
        key: 'repeatedSpelling',
        label: 'Dieja berulang',
        type: 'boolean',
        defaultValue: false,
        helperText: 'Apakah siswa mengeja huruf per huruf berulang kali saat membaca?',
      },
    ],
    targetChecklistCode: 'BA6',
  },
  {
    code: 'TA6',
    order: 6,
    domain: 'DISLEKSIA',
    sayToStudent: '“Sebut angka ini, cepat dan tepat.”',
    materialSummary: 'Kartu 4 baris × 5 angka (angka 2–9, acak)',
    stimulusTitle: 'Kartu Penyebutan Cepat Angka 4×5 (TA6)',
    stimulusGrid: [
      ['4', '7', '2', '9', '5'],
      ['8', '3', '6', '2', '4'],
      ['5', '9', '7', '3', '8'],
      ['6', '2', '4', '9', '3'],
    ],
    fields: [
      {
        key: 'seconds',
        label: 'Detik (Waktu selesai)',
        type: 'number',
        min: 0,
        max: 600,
        defaultValue: 0,
        hasStopwatch: true,
        helperText: 'Total waktu untuk menyebut ke-20 angka.',
      },
      {
        key: 'wrongCount',
        label: 'Salah (0–20)',
        type: 'number',
        min: 0,
        max: 20,
        defaultValue: 0,
        helperText: 'Jumlah angka yang salah atau terlewat.',
      },
    ],
    targetChecklistCode: 'BA5',
  },
  {
    code: 'TA7',
    order: 7,
    domain: 'DISLEKSIA',
    sayToStudent: '“Baca kata ini.”',
    materialSummary:
      'Kartu kata: kelinci, jendela, sepeda, pensil, bendera, mainan, penggaris, perpustakaan',
    stimulusTitle: 'Kartu Kata Panjang (TA7)',
    stimulusItems: [
      'kelinci',
      'jendela',
      'sepeda',
      'pensil',
      'bendera',
      'mainan',
      'penggaris',
      'perpustakaan',
    ],
    fields: [
      {
        key: 'wrongCount',
        label: 'Salah (0–8)',
        type: 'number',
        min: 0,
        max: 8,
        defaultValue: 0,
        helperText: 'Jumlah kata panjang yang salah dibaca atau ditebak.',
      },
    ],
    targetChecklistCode: 'BA4',
  },
  {
    code: 'TA8',
    order: 8,
    domain: 'DISLEKSIA',
    sayToStudent: '“Ini kata karangan. Coba baca.”',
    materialSummary:
      'Kartu kata: mupa, dabi, kolu, nesi, tipa, rogu, sibo, lamu',
    stimulusTitle: 'Kartu Kata Karangan / Non-Kata (TA8)',
    stimulusItems: ['mupa', 'dabi', 'kolu', 'nesi', 'tipa', 'rogu', 'sibo', 'lamu'],
    fields: [
      {
        key: 'wrongCount',
        label: 'Salah (0–8)',
        type: 'number',
        min: 0,
        max: 8,
        defaultValue: 0,
        helperText: 'Jumlah kata karangan yang salah dilafalkan.',
      },
    ],
    targetChecklistCode: 'BA3',
  },
  {
    code: 'TA9',
    order: 9,
    domain: 'DISLEKSIA',
    sayToStudent: '“Baca cerita ini dengan suara keras.”',
    materialSummary: 'Teks cerita Mimi (38 kata)',
    stimulusTitle: 'Teks Cerita Pendek — 38 Kata (TA9–TA10)',
    stimulusStoryText: READING_STORY_TEXT,
    fields: [
      {
        key: 'seconds',
        label: 'Detik (Waktu membaca)',
        type: 'number',
        min: 0,
        max: 600,
        defaultValue: 0,
        hasStopwatch: true,
        helperText: 'Catat durasi membaca teks 38 kata sampai selesai.',
      },
      {
        key: 'pauseOrRepeat',
        label: 'Berhenti atau mengulang kata',
        type: 'boolean',
        defaultValue: false,
        helperText: 'Apakah siswa sering berhenti lama atau mengulang-ulang kata?',
      },
    ],
    targetChecklistCode: 'BA2',
  },
  {
    code: 'TA10',
    order: 10,
    domain: 'DISLEKSIA',
    sayToStudent: '“Jawab pertanyaan ini. Boleh lihat teksnya.”',
    materialSummary:
      '1) Siapa nama kucing Rani? 2) Apa yang Rani berikan kepada Mimi? 3) Di mana Mimi tidur setelah makan? 4) Mengapa Mimi menunggu di dekat pintu dapur?',
    stimulusTitle: 'Pertanyaan Pemahaman Bacaan (TA10)',
    stimulusStoryText: READING_STORY_TEXT,
    stimulusItems: [
      '1) Siapa nama kucing Rani?',
      '2) Apa yang Rani berikan kepada Mimi?',
      '3) Di mana Mimi tidur setelah makan?',
      '4) Mengapa Mimi menunggu di dekat pintu dapur?',
    ],
    answerKeyNote:
      'Kunci: 1) Mimi; 2) Susu dan ikan kecil; 3) Di bawah pohon mangga di halaman; 4) Jawaban tersirat (mis. karena lapar / menunggu makanan).',
    fields: [
      {
        key: 'wrongCount',
        label: 'Salah (0–4)',
        type: 'number',
        min: 0,
        max: 4,
        defaultValue: 0,
        helperText: 'Jumlah pertanyaan pemahaman yang tidak terjawab tepat.',
      },
    ],
    targetChecklistCode: 'BA1',
  },

  // ==================== 3B. DISGRAFIA (TB1 - TB10) ====================
  {
    code: 'TB1',
    order: 1,
    domain: 'DISGRAFIA',
    sayToStudent: '“Tiru gambar ini.”',
    materialSummary:
      'Pilih 5: garis tegak, garis datar, lingkaran, tanda tambah, persegi, segitiga',
    stimulusTitle: 'Bentuk Dasar untuk Ditiru (TB1)',
    stimulusItems: [
      '| (Garis tegak)',
      '— (Garis datar)',
      '○ (Lingkaran)',
      '+ (Tanda tambah)',
      '□ (Persegi)',
      '△ (Segitiga)',
    ],
    answerKeyNote: 'Pilih 5 bentuk dasar untuk ditiru siswa pada kertas.',
    fields: [
      {
        key: 'wrongCount',
        label: 'Salah (0–5)',
        type: 'number',
        min: 0,
        max: 5,
        defaultValue: 0,
        helperText: 'Jumlah gambar dasar yang tidak mirip saat ditiru.',
      },
    ],
    targetChecklistCode: 'BB10',
  },
  {
    code: 'TB2',
    order: 2,
    domain: 'DISGRAFIA',
    sayToStudent: '“Tulis namamu. Jangan lihat contoh.”',
    materialSummary: 'Kertas bergaris',
    fields: [
      {
        key: 'fullNameLegible',
        label: 'Nama lengkap dan terbaca',
        type: 'boolean',
        defaultValue: true,
        helperText: 'Pilih Ya bila nama lengkap tertulis jelas dan terbaca.',
      },
    ],
    targetChecklistCode: 'BB9',
  },
  {
    code: 'TB3',
    order: 3,
    domain: 'DISGRAFIA',
    sayToStudent: '“Aku sebut huruf. Tulis huruf itu.”',
    materialSummary: 'Sebut: a, m, s, b, d, p, k, n, t, g',
    stimulusTitle: 'Daftar Huruf Dikte (TB3)',
    stimulusItems: ['a', 'm', 's', 'b', 'd', 'p', 'k', 'n', 't', 'g'],
    answerKeyNote: 'Guru menyebut huruf satu per satu tanpa memperlihatkan contoh.',
    fields: [
      {
        key: 'wrongCount',
        label: 'Salah bentuk atau terbalik (0–10)',
        type: 'number',
        min: 0,
        max: 10,
        defaultValue: 0,
        helperText: 'Jumlah huruf yang terbalik (mis. b jadi d) atau salah bentuk.',
      },
    ],
    targetChecklistCode: 'BB8',
  },
  {
    code: 'TB4',
    order: 4,
    domain: 'DISGRAFIA',
    sayToStudent: '“Tulis ulang kata di kartu ini.”',
    materialSummary: 'Kata: bola, sapi, buku, kelinci, sekolah',
    stimulusTitle: 'Kartu Kata untuk Disalin (TB4)',
    stimulusItems: ['bola', 'sapi', 'buku', 'kelinci', 'sekolah'],
    fields: [
      {
        key: 'wrongCount',
        label: 'Salah (0–5)',
        type: 'number',
        min: 0,
        max: 5,
        defaultValue: 0,
        helperText: 'Jumlah kata yang salah disalin dari kartu.',
      },
    ],
    targetChecklistCode: 'BB7',
  },
  {
    code: 'TB5',
    order: 5,
    domain: 'DISGRAFIA',
    sayToStudent: '“Tulis ulang kalimat di papan tulis.”',
    materialSummary: 'Dari jarak ± 3 m: Ibu dan adik pergi ke pasar pagi ini.',
    stimulusTitle: 'Kalimat Papan Tulis (TB5)',
    stimulusStoryText: 'Ibu dan adik pergi ke pasar pagi ini.',
    fields: [
      {
        key: 'wrongCount',
        label: 'Jumlah salah',
        type: 'number',
        min: 0,
        max: 50,
        defaultValue: 0,
        helperText: 'Jumlah huruf atau kata yang hilang, bertambah, atau tertukar.',
      },
    ],
    targetChecklistCode: 'BB6',
  },
  {
    code: 'TB6',
    order: 6,
    domain: 'DISGRAFIA',
    sayToStudent: '“Tulis kalimat ini dengan rapi.”',
    materialSummary: 'Buku bergaris: Kakak membeli roti dan susu.',
    stimulusTitle: 'Kalimat Kerapian Menulis (TB6)',
    stimulusStoryText: 'Kakak membeli roti dan susu.',
    fields: [
      {
        key: 'untidyCount',
        label: 'Hal yang tidak rapi (0–3)',
        type: 'number',
        min: 0,
        max: 3,
        defaultValue: 0,
        helperText: 'Aspek yang bermasalah: (1) ukuran huruf, (2) jarak antarkata, (3) lurus di garis.',
      },
    ],
    targetChecklistCode: 'BB5',
  },
  {
    code: 'TB7',
    order: 7,
    domain: 'DISGRAFIA',
    sayToStudent: '“Aku ucapkan kata, kamu tulis.”',
    materialSummary:
      'Kata: rumah, sekolah, kelinci, pensil, bendera, jendela, makanan, mangga, penghapus, pelangi',
    stimulusTitle: 'Daftar 10 Kata Dikte (TB7)',
    stimulusItems: [
      'rumah',
      'sekolah',
      'kelinci',
      'pensil',
      'bendera',
      'jendela',
      'makanan',
      'mangga',
      'penghapus',
      'pelangi',
    ],
    fields: [
      {
        key: 'wrongCount',
        label: 'Salah eja (0–10)',
        type: 'number',
        min: 0,
        max: 10,
        defaultValue: 0,
        helperText: 'Jumlah kata yang salah eja saat didiktekan.',
      },
    ],
    targetChecklistCode: 'BB4',
  },
  {
    code: 'TB8',
    order: 8,
    domain: 'DISGRAFIA',
    sayToStudent: '“Tulis ulang kalimat ini, secepat dan serapi mungkin.”',
    materialSummary:
      'Setiap hari Minggu kami pergi ke taman bermain bersama teman.',
    stimulusTitle: 'Kalimat Kecepatan & Ketahanan Menulis (TB8)',
    stimulusStoryText:
      'Setiap hari Minggu kami pergi ke taman bermain bersama teman.',
    fields: [
      {
        key: 'seconds',
        label: 'Detik (Waktu menulis)',
        type: 'number',
        min: 0,
        max: 600,
        defaultValue: 0,
        hasStopwatch: true,
        helperText: 'Waktu selesai menyalin kalimat.',
      },
      {
        key: 'tenseOrTired',
        label: 'Tampak tegang atau lelah',
        type: 'boolean',
        defaultValue: false,
        helperText: 'Apakah tangan tampak kaku/tegang atau siswa mengeluh lelah?',
      },
    ],
    targetChecklistCode: 'BB3',
  },
  {
    code: 'TB9',
    order: 9,
    domain: 'DISGRAFIA',
    sayToStudent:
      '“Aku ucapkan dua kalimat, kamu tulis lengkap dengan tanda baca.”',
    materialSummary:
      '1) Ayah membeli buku di toko. 2) Ke mana Budi pergi?',
    stimulusTitle: 'Kalimat Dikte Tanda Baca & Kapital (TB9)',
    stimulusItems: [
      '1) Ayah membeli buku di toko.',
      '2) Ke mana Budi pergi?',
    ],
    answerKeyNote:
      '5 unsur yang dinilai: huruf besar awal kalimat, huruf besar nama Budi, tanda titik (.), tanda tanya (?), dan ejaan.',
    fields: [
      {
        key: 'wrongCount',
        label: 'Unsur salah (0–5)',
        type: 'number',
        min: 0,
        max: 5,
        defaultValue: 0,
        helperText: 'Jumlah unsur salah dari 5 aspek (kapital awal, kapital Budi, titik, tanda tanya, ejaan).',
      },
    ],
    targetChecklistCode: 'BB2',
  },
  {
    code: 'TB10',
    order: 10,
    domain: 'DISGRAFIA',
    sayToStudent:
      '“Tulis 3–4 kalimat tentang kegiatanmu di hari libur. Waktunya 5 menit.”',
    materialSummary: 'Kertas bergaris (durasi maksimal 5 menit / 300 detik)',
    fields: [
      {
        key: 'sentenceCount',
        label: 'Jumlah kalimat',
        type: 'number',
        min: 0,
        max: 30,
        defaultValue: 3,
        countdownSeconds: 300,
        hasStopwatch: true,
        helperText: 'Banyaknya kalimat yang berhasil ditulis dalam 5 menit.',
      },
      {
        key: 'coherent',
        label: 'Ceritanya runtut',
        type: 'boolean',
        defaultValue: true,
        helperText: 'Apakah alur ide cerita berurutan dan dapat dipahami?',
      },
      {
        key: 'legible80',
        label: 'Terbaca ≥ 80%',
        type: 'boolean',
        defaultValue: true,
        helperText: 'Apakah minimal 80% tulisan dapat dibaca dengan jelas?',
      },
    ],
    targetChecklistCode: 'BB1',
  },

  // ==================== 3C. DISKALKULIA (TC1 - TC10) ====================
  {
    code: 'TC1',
    order: 1,
    domain: 'DISKALKULIA',
    sayToStudent: '“Hitung balok ini satu per satu. Semuanya berapa?”',
    materialSummary: '10 balok konkret',
    fields: [
      {
        key: 'countOneByOneCorrect',
        label: 'Hitung satu per satu benar',
        type: 'boolean',
        defaultValue: true,
        helperText: 'Apakah korespondensi satu-satu (menunjuk balok sambil menghitung) tepat?',
      },
      {
        key: 'knowsTotal',
        label: 'Tahu jumlah semuanya',
        type: 'boolean',
        defaultValue: true,
        helperText: 'Apakah siswa memahami angka terakhir menyatakan jumlah total (kardinalitas = 10)?',
      },
    ],
    targetChecklistCode: 'BC10',
  },
  {
    code: 'TC2',
    order: 2,
    domain: 'DISKALKULIA',
    sayToStudent: '“Baca angka ini.”',
    materialSummary: '3, 7, 12, 8, 15, 6, 19, 11, 20, 9',
    stimulusTitle: 'Kartu Angka (TC2)',
    stimulusItems: ['3', '7', '12', '8', '15', '6', '19', '11', '20', '9'],
    fields: [
      {
        key: 'wrongCount',
        label: 'Salah (0–10)',
        type: 'number',
        min: 0,
        max: 10,
        defaultValue: 0,
        helperText: 'Jumlah angka yang salah dibaca.',
      },
    ],
    targetChecklistCode: 'BC9',
  },
  {
    code: 'TC3',
    order: 3,
    domain: 'DISKALKULIA',
    sayToStudent: '“Mana angka yang lebih besar?”',
    materialSummary:
      '7–5, 3–9, 12–21, 18–14, 25–52, 38–83, 49–94, 60–16',
    stimulusTitle: 'Pasangan Perbandingan Angka (TC3)',
    stimulusItems: [
      '7 — 5',
      '3 — 9',
      '12 — 21',
      '18 — 14',
      '25 — 52',
      '38 — 83',
      '49 — 94',
      '60 — 16',
    ],
    answerKeyNote: 'Kunci: 7, 9, 21, 18, 52, 83, 94, 60.',
    fields: [
      {
        key: 'wrongCount',
        label: 'Salah (0–8)',
        type: 'number',
        min: 0,
        max: 8,
        defaultValue: 0,
        helperText: 'Jumlah pasangan yang salah dipilih.',
      },
    ],
    targetChecklistCode: 'BC8',
  },
  {
    code: 'TC4',
    order: 4,
    domain: 'DISKALKULIA',
    sayToStudent: '“Apa angka setelah dan sebelum ini?”',
    materialSummary: 'Setelah: 6, 19, 49. Sebelum: 8, 30, 100',
    stimulusTitle: 'Angka Sebelum & Sesudah (TC4)',
    stimulusItems: [
      'Setelah 6 (→ 7)',
      'Setelah 19 (→ 20)',
      'Setelah 49 (→ 50)',
      'Sebelum 8 (→ 7)',
      'Sebelum 30 (→ 29)',
      'Sebelum 100 (→ 99)',
    ],
    fields: [
      {
        key: 'wrongCount',
        label: 'Salah (0–6)',
        type: 'number',
        min: 0,
        max: 6,
        defaultValue: 0,
        helperText: 'Jumlah item sebelum/sesudah yang salah.',
      },
    ],
    targetChecklistCode: 'BC7',
  },
  {
    code: 'TC5',
    order: 5,
    domain: 'DISKALKULIA',
    sayToStudent: '“Berapa puluhan dan satuannya?”',
    materialSummary: '34, 57, 20, 83 (8 bagian: masing-masing puluhan & satuan)',
    stimulusTitle: 'Kartu Nilai Tempat (TC5)',
    stimulusItems: ['34', '57', '20', '83'],
    answerKeyNote:
      'Kunci (8 butir): 34 (3 puluhan, 4 satuan); 57 (5 puluhan, 7 satuan); 20 (2 puluhan, 0 satuan); 83 (8 puluhan, 3 satuan).',
    fields: [
      {
        key: 'wrongCount',
        label: 'Salah (0–8)',
        type: 'number',
        min: 0,
        max: 8,
        defaultValue: 0,
        helperText: 'Jumlah jawaban puluhan/satuan yang tertukar atau salah (maks 8).',
      },
    ],
    targetChecklistCode: 'BC6',
  },
  {
    code: 'TC6',
    order: 6,
    domain: 'DISKALKULIA',
    sayToStudent: '“Kerjakan secepat mungkin.”',
    materialSummary:
      '3+4, 5+2, 6+3, 4+4, 7+2, 5+5, 8+1, 6+4, 9+1, 3+6',
    stimulusTitle: 'Soal Penjumlahan Dasar (TC6)',
    stimulusItems: [
      '3 + 4',
      '5 + 2',
      '6 + 3',
      '4 + 4',
      '7 + 2',
      '5 + 5',
      '8 + 1',
      '6 + 4',
      '9 + 1',
      '3 + 6',
    ],
    answerKeyNote: 'Kunci: 7, 7, 9, 8, 9, 10, 9, 10, 10, 9.',
    fields: [
      {
        key: 'wrongCount',
        label: 'Salah (0–10)',
        type: 'number',
        min: 0,
        max: 10,
        defaultValue: 0,
        helperText: 'Jumlah soal penjumlahan yang salah.',
      },
      {
        key: 'seconds',
        label: 'Detik (Waktu selesai)',
        type: 'number',
        min: 0,
        max: 600,
        defaultValue: 0,
        hasStopwatch: true,
        helperText: 'Durasi pengerjaan 10 soal penjumlahan.',
      },
      {
        key: 'usedFingers',
        label: 'Pakai jari',
        type: 'boolean',
        defaultValue: false,
        helperText: 'Apakah siswa mengandalkan hitungan jari untuk penjumlahan dasar ini?',
      },
    ],
    targetChecklistCode: 'BC5',
  },
  {
    code: 'TC7',
    order: 7,
    domain: 'DISKALKULIA',
    sayToStudent: '“Kerjakan soal ini.”',
    materialSummary:
      '9−4, 8−3, 10−6, 7−2, 12−5, 15−8, 13−6, 11−4, 14−9, 16−7',
    stimulusTitle: 'Soal Pengurangan Dasar (TC7)',
    stimulusItems: [
      '9 − 4',
      '8 − 3',
      '10 − 6',
      '7 − 2',
      '12 − 5',
      '15 − 8',
      '13 − 6',
      '11 − 4',
      '14 − 9',
      '16 − 7',
    ],
    answerKeyNote: 'Kunci: 5, 5, 4, 5, 7, 7, 7, 7, 5, 9.',
    fields: [
      {
        key: 'wrongCount',
        label: 'Salah (0–10)',
        type: 'number',
        min: 0,
        max: 10,
        defaultValue: 0,
        helperText: 'Jumlah soal pengurangan yang salah.',
      },
      {
        key: 'seconds',
        label: 'Detik (Waktu selesai)',
        type: 'number',
        min: 0,
        max: 600,
        defaultValue: 0,
        hasStopwatch: true,
        helperText: 'Durasi pengerjaan 10 soal pengurangan.',
      },
    ],
    targetChecklistCode: 'BC4',
  },
  {
    code: 'TC8',
    order: 8,
    domain: 'DISKALKULIA',
    sayToStudent: '“Kerjakan di kertas.”',
    materialSummary:
      '23+14, 46+27, 58−23, 62−35, 74+19 (benar: 37, 73, 35, 27, 93)',
    stimulusTitle: 'Soal Hitung Bersusun (TC8)',
    stimulusItems: ['23 + 14', '46 + 27', '58 − 23', '62 − 35', '74 + 19'],
    answerKeyNote: 'Kunci: 37, 73, 35, 27, 93.',
    fields: [
      {
        key: 'wrongCount',
        label: 'Salah (0–5)',
        type: 'number',
        min: 0,
        max: 5,
        defaultValue: 0,
        helperText: 'Jumlah soal hitung bersusun yang salah (mis. lupa menyimpan/meminjam).',
      },
    ],
    targetChecklistCode: 'BC3',
  },
  {
    code: 'TC9',
    order: 9,
    domain: 'DISKALKULIA',
    sayToStudent: '“Kerjakan soal ini.”',
    materialSummary:
      '2×3, 5×4, 3×3, 4×2, 5×5, 2×8, 3×4, 10×6, 4×4, 5×7. Bila belum diajarkan, ganti soal setara.',
    stimulusTitle: 'Soal Perkalian Dasar (TC9)',
    stimulusItems: [
      '2 × 3',
      '5 × 4',
      '3 × 3',
      '4 × 2',
      '5 × 5',
      '2 × 8',
      '3 × 4',
      '10 × 6',
      '4 × 4',
      '5 × 7',
    ],
    answerKeyNote: 'Kunci: 6, 20, 9, 8, 25, 16, 12, 60, 16, 35.',
    fields: [
      {
        key: 'wrongCount',
        label: 'Salah (0–10)',
        type: 'number',
        min: 0,
        max: 10,
        defaultValue: 0,
        helperText: 'Jumlah soal perkalian yang salah.',
      },
      {
        key: 'seconds',
        label: 'Detik (Waktu selesai)',
        type: 'number',
        min: 0,
        max: 600,
        defaultValue: 0,
        hasStopwatch: true,
        helperText: 'Durasi pengerjaan 10 soal perkalian.',
      },
    ],
    targetChecklistCode: 'BC2',
  },
  {
    code: 'TC10',
    order: 10,
    domain: 'DISKALKULIA',
    sayToStudent: '“Dengarkan soal cerita ini, lalu jawab.”',
    materialSummary:
      '1) Ali 12−5 (7) 2) 4 kotak × 3 permen (12) 3) Ibu 15 apel + 8 jeruk (23) 4) Sinta 20−6+4 (18)',
    stimulusTitle: '4 Soal Cerita Matematika (TC10)',
    stimulusItems: [
      '1) Ali punya 12 kelereng. Ia memberi 5 kepada Budi. Sisa berapa?',
      '2) Ada 4 kotak. Tiap kotak berisi 3 permen. Semuanya berapa?',
      '3) Ibu membeli 15 apel dan 8 jeruk. Semuanya berapa?',
      '4) Sinta punya 20 stiker. Ia memberi 6, lalu membeli 4 lagi. Sekarang berapa?',
    ],
    answerKeyNote: 'Kunci: 1) 7; 2) 12; 3) 23; 4) 18.',
    fields: [
      {
        key: 'wrongCount',
        label: 'Salah (0–4)',
        type: 'number',
        min: 0,
        max: 4,
        defaultValue: 0,
        helperText: 'Jumlah soal cerita yang dijawab salah.',
      },
    ],
    targetChecklistCode: 'BC1',
  },
]

export const GUTTMAN_CHECKLIST: ChecklistDefinition[] = [
  // ==================== 4A. DISLEKSIA (BA1 - BA10) ====================
  {
    code: 'BA1',
    order: 1,
    domain: 'DISLEKSIA',
    signObserved: 'Sulit memahami bacaan',
    sourceTaskCode: 'TA10',
    basis: 'DSM',
    basisDetail: BASIS_REFERENCES.DSM,
  },
  {
    code: 'BA2',
    order: 2,
    domain: 'DISLEKSIA',
    signObserved: 'Membaca patah-patah atau lambat',
    sourceTaskCode: 'TA9',
    basis: 'DSM',
    basisDetail: BASIS_REFERENCES.DSM,
  },
  {
    code: 'BA3',
    order: 3,
    domain: 'DISLEKSIA',
    signObserved: 'Salah membaca kata karangan',
    sourceTaskCode: 'TA8',
    basis: 'Sh',
    basisDetail: BASIS_REFERENCES.Sh,
  },
  {
    code: 'BA4',
    order: 4,
    domain: 'DISLEKSIA',
    signObserved: 'Salah baca atau menebak kata panjang',
    sourceTaskCode: 'TA7',
    basis: 'DSM',
    basisDetail: BASIS_REFERENCES.DSM,
  },
  {
    code: 'BA5',
    order: 5,
    domain: 'DISLEKSIA',
    signObserved: 'Lambat menyebut deretan angka',
    sourceTaskCode: 'TA6',
    basis: 'Sn',
    basisDetail: BASIS_REFERENCES.Sn,
  },
  {
    code: 'BA6',
    order: 6,
    domain: 'DISLEKSIA',
    signObserved: 'Huruf hilang, bertambah, atau berganti saat membaca kata pendek',
    sourceTaskCode: 'TA5',
    basis: 'DSM; Sh',
    basisDetail: `${BASIS_REFERENCES.DSM}; ${BASIS_REFERENCES.Sh}`,
  },
  {
    code: 'BA7',
    order: 7,
    domain: 'DISLEKSIA',
    signObserved: 'Salah menyebut bunyi pertama kata',
    sourceTaskCode: 'TA4',
    basis: 'Sn',
    basisDetail: BASIS_REFERENCES.Sn,
  },
  {
    code: 'BA8',
    order: 8,
    domain: 'DISLEKSIA',
    signObserved: 'Salah memecah kata menjadi suku kata',
    sourceTaskCode: 'TA3',
    basis: 'Sn',
    basisDetail: BASIS_REFERENCES.Sn,
  },
  {
    code: 'BA9',
    order: 9,
    domain: 'DISLEKSIA',
    signObserved: 'Tertukar huruf yang mirip (b–d, p–q, m–n)',
    sourceTaskCode: 'TA2',
    basis: 'Sh; Ly',
    basisDetail: `${BASIS_REFERENCES.Sh}; ${BASIS_REFERENCES.Ly}`,
  },
  {
    code: 'BA10',
    order: 10,
    domain: 'DISLEKSIA',
    signObserved: 'Tidak kenal nama atau bunyi huruf',
    sourceTaskCode: 'TA1',
    basis: 'Sh; Ly',
    basisDetail: `${BASIS_REFERENCES.Sh}; ${BASIS_REFERENCES.Ly}`,
  },

  // ==================== 4B. DISGRAFIA (BB1 - BB10) ====================
  {
    code: 'BB1',
    order: 1,
    domain: 'DISGRAFIA',
    signObserved: 'Tulisan bebas kurang jelas',
    sourceTaskCode: 'TB10',
    basis: 'DSM',
    basisDetail: BASIS_REFERENCES.DSM,
  },
  {
    code: 'BB2',
    order: 2,
    domain: 'DISGRAFIA',
    signObserved: 'Huruf besar dan tanda baca sering salah',
    sourceTaskCode: 'TB9',
    basis: 'DSM',
    basisDetail: BASIS_REFERENCES.DSM,
  },
  {
    code: 'BB3',
    order: 3,
    domain: 'DISGRAFIA',
    signObserved: 'Menulis lambat atau cepat lelah',
    sourceTaskCode: 'TB8',
    basis: 'BW',
    basisDetail: BASIS_REFERENCES.BW,
  },
  {
    code: 'BB4',
    order: 4,
    domain: 'DISGRAFIA',
    signObserved: 'Salah eja saat dikte',
    sourceTaskCode: 'TB7',
    basis: 'DSM',
    basisDetail: BASIS_REFERENCES.DSM,
  },
  {
    code: 'BB5',
    order: 5,
    domain: 'DISGRAFIA',
    signObserved: 'Tulisan tidak rapi',
    sourceTaskCode: 'TB6',
    basis: 'BW',
    basisDetail: BASIS_REFERENCES.BW,
  },
  {
    code: 'BB6',
    order: 6,
    domain: 'DISGRAFIA',
    signObserved: 'Salah menyalin dari papan tulis',
    sourceTaskCode: 'TB5',
    basis: 'BW',
    basisDetail: BASIS_REFERENCES.BW,
  },
  {
    code: 'BB7',
    order: 7,
    domain: 'DISGRAFIA',
    signObserved: 'Salah menyalin kata dari kartu',
    sourceTaskCode: 'TB4',
    basis: 'BW',
    basisDetail: BASIS_REFERENCES.BW,
  },
  {
    code: 'BB8',
    order: 8,
    domain: 'DISGRAFIA',
    signObserved: 'Menulis huruf terbalik atau salah bentuk (mis. b jadi d)',
    sourceTaskCode: 'TB3',
    basis: 'BW; Ly',
    basisDetail: `${BASIS_REFERENCES.BW}; ${BASIS_REFERENCES.Ly}`,
  },
  {
    code: 'BB9',
    order: 9,
    domain: 'DISGRAFIA',
    signObserved: 'Tidak bisa menulis nama sendiri',
    sourceTaskCode: 'TB2',
    basis: 'BW',
    basisDetail: BASIS_REFERENCES.BW,
  },
  {
    code: 'BB10',
    order: 10,
    domain: 'DISGRAFIA',
    signObserved: 'Gambar dasar tidak mirip saat ditiru',
    sourceTaskCode: 'TB1',
    basis: 'BW',
    basisDetail: BASIS_REFERENCES.BW,
  },

  // ==================== 4C. DISKALKULIA (BC1 - BC10) ====================
  {
    code: 'BC1',
    order: 1,
    domain: 'DISKALKULIA',
    signObserved: 'Sulit menyelesaikan soal cerita',
    sourceTaskCode: 'TC10',
    basis: 'DSM',
    basisDetail: BASIS_REFERENCES.DSM,
  },
  {
    code: 'BC2',
    order: 2,
    domain: 'DISKALKULIA',
    signObserved: 'Belum hafal perkalian dasar',
    sourceTaskCode: 'TC9',
    basis: 'DSM',
    basisDetail: BASIS_REFERENCES.DSM,
  },
  {
    code: 'BC3',
    order: 3,
    domain: 'DISKALKULIA',
    signObserved: 'Salah cara hitung bersusun (lupa menyimpan atau meminjam)',
    sourceTaskCode: 'TC8',
    basis: 'DSM',
    basisDetail: BASIS_REFERENCES.DSM,
  },
  {
    code: 'BC4',
    order: 4,
    domain: 'DISKALKULIA',
    signObserved: 'Pengurangan belum lancar',
    sourceTaskCode: 'TC7',
    basis: 'DSM',
    basisDetail: BASIS_REFERENCES.DSM,
  },
  {
    code: 'BC5',
    order: 5,
    domain: 'DISKALKULIA',
    signObserved: 'Penjumlahan belum lancar',
    sourceTaskCode: 'TC6',
    basis: 'DSM',
    basisDetail: BASIS_REFERENCES.DSM,
  },
  {
    code: 'BC6',
    order: 6,
    domain: 'DISKALKULIA',
    signObserved: 'Tertukar puluhan dan satuan',
    sourceTaskCode: 'TC5',
    basis: 'DSM',
    basisDetail: BASIS_REFERENCES.DSM,
  },
  {
    code: 'BC7',
    order: 7,
    domain: 'DISKALKULIA',
    signObserved: 'Salah menyebut angka sebelum atau sesudah',
    sourceTaskCode: 'TC4',
    basis: 'Ge',
    basisDetail: BASIS_REFERENCES.Ge,
  },
  {
    code: 'BC8',
    order: 8,
    domain: 'DISKALKULIA',
    signObserved: 'Salah memilih angka yang lebih besar',
    sourceTaskCode: 'TC3',
    basis: 'La; Bu',
    basisDetail: `${BASIS_REFERENCES.La}; ${BASIS_REFERENCES.Bu}`,
  },
  {
    code: 'BC9',
    order: 9,
    domain: 'DISKALKULIA',
    signObserved: 'Salah membaca angka',
    sourceTaskCode: 'TC2',
    basis: 'Ge; La',
    basisDetail: `${BASIS_REFERENCES.Ge}; ${BASIS_REFERENCES.La}`,
  },
  {
    code: 'BC10',
    order: 10,
    domain: 'DISKALKULIA',
    signObserved:
      'Tidak bisa menghitung benda satu per satu, atau tidak tahu jumlahnya',
    sourceTaskCode: 'TC1',
    basis: 'Ge',
    basisDetail: BASIS_REFERENCES.Ge,
  },
]

export const DEFAULT_GUTTMAN_THRESHOLDS: GuttmanThresholdsConfig = {
  rules: {
    BA1: { minErrors: 2 },
    BA2: { maxSeconds: 45, isTemporaryTime: true },
    BA3: { minErrors: 2 },
    BA4: { minErrors: 2 },
    BA5: { maxSeconds: 20, minErrors: 2, isTemporaryTime: true },
    BA6: { minErrors: 2 },
    BA7: { minErrors: 2 },
    BA8: { minErrors: 2 },
    BA9: { minErrors: 2 },
    BA10: { minErrors: 2 },

    BB1: { minSentences: 3 },
    BB2: { minErrors: 2 },
    BB3: { maxSeconds: 90, isTemporaryTime: true },
    BB4: { minErrors: 3 },
    BB5: { minUntidy: 2 },
    BB6: { minErrors: 2 },
    BB7: { minErrors: 2 },
    BB8: { minErrors: 2 },
    BB9: {},
    BB10: { minErrors: 2 },

    BC1: { minErrors: 2 },
    BC2: { minErrors: 3, maxSeconds: 90, isTemporaryTime: true },
    BC3: { minErrors: 2 },
    BC4: { minErrors: 3, maxSeconds: 90, isTemporaryTime: true },
    BC5: { minErrors: 2, maxSeconds: 60, isTemporaryTime: true },
    BC6: { minErrors: 2 },
    BC7: { minErrors: 2 },
    BC8: { minErrors: 2 },
    BC9: { minErrors: 2 },
    BC10: {},
  },
  cutoffs: {
    monitoringMin: 3,
    atRiskMin: 6,
  },
}

export function createInitialTaskInputs(
  domains: DomainCode[] = ['DISLEKSIA', 'DISGRAFIA', 'DISKALKULIA']
): TaskInputRecord {
  const initial: TaskInputRecord = {}
  for (const task of GUTTMAN_TASKS) {
    if (!domains.includes(task.domain)) continue
    const fieldValues: Record<string, number | boolean> = {}
    for (const f of task.fields) {
      fieldValues[f.key] = f.defaultValue
    }
    initial[task.code] = fieldValues
  }
  return initial
}

export function getTasksByDomain(domain: DomainCode): TaskDefinition[] {
  return GUTTMAN_TASKS.filter((t) => t.domain === domain).sort(
    (a, b) => a.order - b.order
  )
}

export function getChecklistByDomain(domain: DomainCode): ChecklistDefinition[] {
  return GUTTMAN_CHECKLIST.filter((c) => c.domain === domain).sort(
    (a, b) => a.order - b.order
  )
}

function getNum(
  record: Record<string, number | boolean> | undefined,
  key: string,
  fallback = 0
): number {
  const v = record?.[key]
  return typeof v === 'number' && !Number.isNaN(v) ? v : fallback
}

function getBool(
  record: Record<string, number | boolean> | undefined,
  key: string,
  fallback = false
): boolean {
  const v = record?.[key]
  return typeof v === 'boolean' ? v : fallback
}

export function evaluateChecklistItem(
  item: ChecklistDefinition,
  taskInputs: TaskInputRecord,
  thresholds: GuttmanThresholdsConfig
): ChecklistItemEvaluation {
  const rule =
    thresholds.rules[item.code] ?? DEFAULT_GUTTMAN_THRESHOLDS.rules[item.code]
  const raw = taskInputs[item.sourceTaskCode] ?? {}
  const matchedReasons: string[] = []
  let ruleDescription = ''
  let observedSummary = ''

  switch (item.code) {
    case 'BA1':
    case 'BA3':
    case 'BA4':
    case 'BA7':
    case 'BA8':
    case 'BA9':
    case 'BA10':
    case 'BB2':
    case 'BB4':
    case 'BB6':
    case 'BB7':
    case 'BB8':
    case 'BB10':
    case 'BC1':
    case 'BC3':
    case 'BC6':
    case 'BC7':
    case 'BC8':
    case 'BC9': {
      const minErrors = rule.minErrors ?? 2
      const wrong = getNum(raw, 'wrongCount', 0)
      ruleDescription = `Salah ≥ ${minErrors}`
      observedSummary = `Salah: ${wrong}`
      if (wrong >= minErrors) {
        matchedReasons.push(`Salah ${wrong} ≥ ${minErrors}`)
      }
      break
    }

    case 'BA2': {
      const maxSeconds = rule.maxSeconds ?? 45
      const seconds = getNum(raw, 'seconds', 0)
      const pauseOrRepeat = getBool(raw, 'pauseOrRepeat', false)
      ruleDescription = `Detik > ${maxSeconds}${rule.isTemporaryTime ? '*' : ''}, atau berhenti/mengulang = ya`
      observedSummary = `Waktu: ${seconds} dtk · Berhenti/ulang: ${pauseOrRepeat ? 'Ya' : 'Tidak'}`
      if (seconds > maxSeconds) {
        matchedReasons.push(`Detik ${seconds} > ${maxSeconds}`)
      }
      if (pauseOrRepeat) {
        matchedReasons.push('Berhenti/mengulang = Ya')
      }
      break
    }

    case 'BA5': {
      const maxSeconds = rule.maxSeconds ?? 20
      const minErrors = rule.minErrors ?? 2
      const seconds = getNum(raw, 'seconds', 0)
      const wrong = getNum(raw, 'wrongCount', 0)
      ruleDescription = `Detik > ${maxSeconds}${rule.isTemporaryTime ? '*' : ''}, atau salah ≥ ${minErrors}`
      observedSummary = `Waktu: ${seconds} dtk · Salah: ${wrong}`
      if (seconds > maxSeconds) {
        matchedReasons.push(`Detik ${seconds} > ${maxSeconds}`)
      }
      if (wrong >= minErrors) {
        matchedReasons.push(`Salah ${wrong} ≥ ${minErrors}`)
      }
      break
    }

    case 'BA6': {
      const minErrors = rule.minErrors ?? 2
      const wrong = getNum(raw, 'wrongCount', 0)
      const repeated = getBool(raw, 'repeatedSpelling', false)
      ruleDescription = `Salah ≥ ${minErrors}, atau dieja berulang = ya`
      observedSummary = `Salah: ${wrong} · Dieja berulang: ${repeated ? 'Ya' : 'Tidak'}`
      if (wrong >= minErrors) {
        matchedReasons.push(`Salah ${wrong} ≥ ${minErrors}`)
      }
      if (repeated) {
        matchedReasons.push('Dieja berulang = Ya')
      }
      break
    }

    case 'BB1': {
      const minSentences = rule.minSentences ?? 3
      const sentences = getNum(raw, 'sentenceCount', 3)
      const coherent = getBool(raw, 'coherent', true)
      const legible80 = getBool(raw, 'legible80', true)
      ruleDescription = `Kalimat < ${minSentences}, atau runtut = tidak, atau terbaca ≥ 80% = tidak`
      observedSummary = `Kalimat: ${sentences} · Runtut: ${coherent ? 'Ya' : 'Tidak'} · Terbaca ≥80%: ${legible80 ? 'Ya' : 'Tidak'}`
      if (sentences < minSentences) {
        matchedReasons.push(`Kalimat ${sentences} < ${minSentences}`)
      }
      if (!coherent) {
        matchedReasons.push('Runtut = Tidak')
      }
      if (!legible80) {
        matchedReasons.push('Terbaca ≥ 80% = Tidak')
      }
      break
    }

    case 'BB3': {
      const maxSeconds = rule.maxSeconds ?? 90
      const seconds = getNum(raw, 'seconds', 0)
      const tenseOrTired = getBool(raw, 'tenseOrTired', false)
      ruleDescription = `Detik > ${maxSeconds}${rule.isTemporaryTime ? '*' : ''}, atau tegang/lelah = ya`
      observedSummary = `Waktu: ${seconds} dtk · Tegang/lelah: ${tenseOrTired ? 'Ya' : 'Tidak'}`
      if (seconds > maxSeconds) {
        matchedReasons.push(`Detik ${seconds} > ${maxSeconds}`)
      }
      if (tenseOrTired) {
        matchedReasons.push('Tegang/lelah = Ya')
      }
      break
    }

    case 'BB5': {
      const minUntidy = rule.minUntidy ?? 2
      const untidy = getNum(raw, 'untidyCount', 0)
      ruleDescription = `Hal tidak rapi ≥ ${minUntidy}`
      observedSummary = `Hal tidak rapi: ${untidy}`
      if (untidy >= minUntidy) {
        matchedReasons.push(`Tidak rapi ${untidy} ≥ ${minUntidy}`)
      }
      break
    }

    case 'BB9': {
      const legible = getBool(raw, 'fullNameLegible', true)
      ruleDescription = 'Nama lengkap dan terbaca = tidak'
      observedSummary = `Nama lengkap & terbaca: ${legible ? 'Ya' : 'Tidak'}`
      if (!legible) {
        matchedReasons.push('Nama lengkap & terbaca = Tidak')
      }
      break
    }

    case 'BC2':
    case 'BC4': {
      const minErrors = rule.minErrors ?? 3
      const maxSeconds = rule.maxSeconds ?? 90
      const wrong = getNum(raw, 'wrongCount', 0)
      const seconds = getNum(raw, 'seconds', 0)
      ruleDescription = `Salah ≥ ${minErrors}, atau detik > ${maxSeconds}${rule.isTemporaryTime ? '*' : ''}`
      observedSummary = `Salah: ${wrong} · Waktu: ${seconds} dtk`
      if (wrong >= minErrors) {
        matchedReasons.push(`Salah ${wrong} ≥ ${minErrors}`)
      }
      if (seconds > maxSeconds) {
        matchedReasons.push(`Detik ${seconds} > ${maxSeconds}`)
      }
      break
    }

    case 'BC5': {
      const minErrors = rule.minErrors ?? 2
      const maxSeconds = rule.maxSeconds ?? 60
      const wrong = getNum(raw, 'wrongCount', 0)
      const seconds = getNum(raw, 'seconds', 0)
      const usedFingers = getBool(raw, 'usedFingers', false)
      ruleDescription = `Salah ≥ ${minErrors}, atau detik > ${maxSeconds}${rule.isTemporaryTime ? '*' : ''}, atau pakai jari = ya`
      observedSummary = `Salah: ${wrong} · Waktu: ${seconds} dtk · Pakai jari: ${usedFingers ? 'Ya' : 'Tidak'}`
      if (wrong >= minErrors) {
        matchedReasons.push(`Salah ${wrong} ≥ ${minErrors}`)
      }
      if (seconds > maxSeconds) {
        matchedReasons.push(`Detik ${seconds} > ${maxSeconds}`)
      }
      if (usedFingers) {
        matchedReasons.push('Pakai jari = Ya')
      }
      break
    }

    case 'BC10': {
      const countCorrect = getBool(raw, 'countOneByOneCorrect', true)
      const knowsTotal = getBool(raw, 'knowsTotal', true)
      ruleDescription = 'Hitung benar = tidak, atau tahu jumlah = tidak'
      observedSummary = `Hitung 1-1 benar: ${countCorrect ? 'Ya' : 'Tidak'} · Tahu jumlah: ${knowsTotal ? 'Ya' : 'Tidak'}`
      if (!countCorrect) {
        matchedReasons.push('Hitung 1-1 benar = Tidak')
      }
      if (!knowsTotal) {
        matchedReasons.push('Tahu jumlah = Tidak')
      }
      break
    }
  }

  return {
    code: item.code,
    order: item.order,
    domain: item.domain,
    signObserved: item.signObserved,
    sourceTaskCode: item.sourceTaskCode,
    basis: item.basis,
    ruleDescription,
    observedSummary,
    visible: matchedReasons.length > 0 ? 1 : 0,
    matchedReasons,
  }
}

export function classifyGuttmanScore(
  totalVisible: number,
  cutoffs: CategoryCutoffs
): { riskLevel: RiskLevel; categoryLabel: string } {
  if (totalVisible >= cutoffs.atRiskMin) {
    return {
      riskLevel: 'Tinggi',
      categoryLabel: 'Berisiko, rujuk untuk asesmen lanjutan',
    }
  }
  if (totalVisible >= cutoffs.monitoringMin) {
    return {
      riskLevel: 'Sedang',
      categoryLabel: 'Perlu pemantauan dan latihan tambahan',
    }
  }
  return {
    riskLevel: 'Rendah',
    categoryLabel: 'Tidak terindikasi',
  }
}

export function analyzeGuttmanPattern(
  items: { code: ChecklistCode; order: number; visible: 0 | 1 }[]
): {
  totalVisible: number
  highestVisibleOrder: number | null
  highestVisibleCode: ChecklistCode | null
  isSequential: boolean
  sequenceErrors: number
  gapItems: ChecklistCode[]
  jumpItems: ChecklistCode[]
} {
  const sorted = [...items].sort((a, b) => a.order - b.order)
  const totalVisible = sorted.reduce<number>((sum, item) => sum + item.visible, 0)

  let highestVisibleOrder: number | null = null
  let highestVisibleCode: ChecklistCode | null = null
  for (const item of sorted) {
    if (item.visible === 1) {
      highestVisibleOrder = item.order
      highestVisibleCode = item.code
    }
  }

  // Goodenough-Edwards deviation from ideal Guttman pattern [1..1 (totalVisible), 0..0 (rest)]
  let sequenceErrors = 0
  sorted.forEach((item, idx) => {
    const expected: 0 | 1 = idx < totalVisible ? 1 : 0
    if (item.visible !== expected) {
      sequenceErrors += 1
    }
  })

  const gapItems: ChecklistCode[] = []
  const jumpItems: ChecklistCode[] = []
  let seenZero = false

  for (const item of sorted) {
    if (highestVisibleOrder !== null && item.order < highestVisibleOrder && item.visible === 0) {
      gapItems.push(item.code)
    }
    if (item.visible === 0) {
      seenZero = true
    } else if (seenZero && item.visible === 1) {
      jumpItems.push(item.code)
    }
  }

  return {
    totalVisible,
    highestVisibleOrder,
    highestVisibleCode,
    isSequential: sequenceErrors === 0,
    sequenceErrors,
    gapItems,
    jumpItems,
  }
}

export function evaluateDomainGuttman(
  domain: DomainCode,
  taskInputs: TaskInputRecord
): DomainGuttmanEvaluation {
  const thresholds = DEFAULT_GUTTMAN_THRESHOLDS
  const checklistDefs = getChecklistByDomain(domain)
  const items = checklistDefs.map((def) =>
    evaluateChecklistItem(def, taskInputs, thresholds)
  )
  const pattern = analyzeGuttmanPattern(items)
  const classification = classifyGuttmanScore(
    pattern.totalVisible,
    thresholds.cutoffs
  )
  const meta = DOMAIN_META[domain]

  return {
    domain,
    domainName: meta.name,
    domainShortCode: meta.checklistPrefix,
    items,
    totalVisible: pattern.totalVisible,
    maxScore: 10,
    percentageScore: Math.round((pattern.totalVisible / 10) * 100),
    highestVisibleOrder: pattern.highestVisibleOrder,
    highestVisibleCode: pattern.highestVisibleCode,
    isSequential: pattern.isSequential,
    sequenceErrors: pattern.sequenceErrors,
    gapItems: pattern.gapItems,
    jumpItems: pattern.jumpItems,
    categoryLabel: classification.categoryLabel,
    riskLevel: classification.riskLevel,
  }
}

export function calculateGuttmanScreening(
  category: ScreeningCategory,
  taskInputs: TaskInputRecord,
  _studentName?: string
): GuttmanScreeningResult {
  const thresholds = DEFAULT_GUTTMAN_THRESHOLDS
  const domains: DomainCode[] =
    category === 'KOMPREHENSIF'
      ? ['DISLEKSIA', 'DISGRAFIA', 'DISKALKULIA']
      : [category]

  const domainResults = domains.map((d) =>
    evaluateDomainGuttman(d, taskInputs)
  )

  const totalScore = domainResults.reduce((sum, r) => sum + r.totalVisible, 0)
  const maxScore = domainResults.length * 10
  const percentageScore = Math.round((totalScore / maxScore) * 100)
  const isSequential = domainResults.every((r) => r.isSequential)

  let riskLevel: RiskLevel = 'Rendah'
  if (domainResults.some((r) => r.riskLevel === 'Tinggi')) {
    riskLevel = 'Tinggi'
  } else if (domainResults.some((r) => r.riskLevel === 'Sedang')) {
    riskLevel = 'Sedang'
  }

  const categoryLabel =
    riskLevel === 'Tinggi'
      ? 'Berisiko, rujuk untuk asesmen lanjutan'
      : riskLevel === 'Sedang'
        ? 'Perlu pemantauan dan latihan tambahan'
        : 'Tidak terindikasi'

  const highestVisibleItem =
    domainResults.length === 1
      ? domainResults[0].highestVisibleOrder
        ? `Tanda #${domainResults[0].highestVisibleOrder}`
        : '-'
      : domainResults
          .map(
            (r) =>
              `${r.domainName.split(' ')[0]}: ${r.highestVisibleOrder ? `Tanda #${r.highestVisibleOrder}` : '-'}`
          )
          .join(' | ')

  let summaryTitle = ''
  if (domainResults.length === 1) {
    const single = domainResults[0]
    summaryTitle = `${single.domainName}: ${single.categoryLabel} (${single.totalVisible}/10)`
  } else {
    const atRiskDomains = domainResults.filter((r) => r.riskLevel === 'Tinggi')
    const monitorDomains = domainResults.filter((r) => r.riskLevel === 'Sedang')

    summaryTitle =
      atRiskDomains.length > 0
        ? `Ringkasan 3 Bidang: Terdeteksi Risiko pada ${atRiskDomains.map((r) => r.domainName.split(' ')[0]).join(', ')}`
        : monitorDomains.length > 0
          ? `Ringkasan 3 Bidang: Perlu Pemantauan pada ${monitorDomains.map((r) => r.domainName.split(' ')[0]).join(', ')}`
          : 'Ringkasan 3 Bidang: Tidak Terindikasi'
  }

  return {
    instrumentVersion: 'GUTTMAN_V1',
    category,
    totalScore,
    maxScore,
    percentageScore,
    riskLevel,
    categoryLabel,
    highestVisibleItem,
    isSequential,
    summaryTitle,
    domainResults,
    thresholdsUsed: thresholds,
  }
}

export interface DomainValidationStats {
  domain: DomainCode
  domainName: string
  sampleCount: number
  sequentialCount: number
  nonSequentialCount: number
  totalErrors: number
  kr: number | null
  ks: number | null
  krPassed: boolean
  ksPassed: boolean
  itemStats: {
    code: ChecklistCode
    order: number
    signObserved: string
    sourceTaskCode: TaskCode
    visibleCount: number
    endorsementPercent: number
  }[]
}

/**
 * Menghitung Koefisien Reproduksibilitas (Kr) dan Skalabilitas (Ks)
 * berdasarkan hasil checklist Guttman per domain (Bagian 2 & Bagian 7).
 */
export function computeScaleValidationStats(
  domain: DomainCode,
  evaluations: DomainGuttmanEvaluation[]
): DomainValidationStats {
  const checklist = getChecklistByDomain(domain)
  const n = evaluations.length
  const k = checklist.length

  let sequentialCount = 0
  let totalErrors = 0
  const itemCounts = new Map<ChecklistCode, number>()
  for (const def of checklist) {
    itemCounts.set(def.code, 0)
  }

  for (const ev of evaluations) {
    if (ev.isSequential) sequentialCount += 1
    totalErrors += ev.sequenceErrors
    for (const item of ev.items) {
      if (item.visible === 1) {
        itemCounts.set(item.code, (itemCounts.get(item.code) ?? 0) + 1)
      }
    }
  }

  // Max marginal errors = sum_i min(count_1_i, n - count_1_i)
  let maxMarginalErrors = 0
  const itemStats = checklist.map((def) => {
    const visibleCount = itemCounts.get(def.code) ?? 0
    maxMarginalErrors += Math.min(visibleCount, Math.max(0, n - visibleCount))
    return {
      code: def.code,
      order: def.order,
      signObserved: def.signObserved,
      sourceTaskCode: def.sourceTaskCode,
      visibleCount,
      endorsementPercent: n > 0 ? Math.round((visibleCount / n) * 100) : 0,
    }
  })

  const kr = n > 0 ? Number((1 - totalErrors / (k * n)).toFixed(3)) : null
  const ks =
    n > 0 && maxMarginalErrors > 0
      ? Number((1 - totalErrors / maxMarginalErrors).toFixed(3))
      : null

  return {
    domain,
    domainName: DOMAIN_META[domain].name,
    sampleCount: n,
    sequentialCount,
    nonSequentialCount: n - sequentialCount,
    totalErrors,
    kr,
    ks,
    krPassed: kr !== null && kr >= 0.9,
    ksPassed: ks !== null && ks >= 0.6,
    itemStats,
  }
}

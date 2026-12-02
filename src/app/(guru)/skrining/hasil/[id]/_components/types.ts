export interface ScreeningDetailItem {
  id: string
  registrationNumber?: string | null
  category: string
  riskLevel: string
  totalScore: number
  maxPossibleScore: number
  percentageScore: number
  taskName?: string | null
  taskProofNotes?: string | null
  taskProofUrl?: string | null
  systemRecommendation?: string | null
  actionPlan?: string | null
  dailyIndication?: string | null
  dailyGeneralNote?: string | null
  instrumentVersion?: string | null
  prerequisiteData?: string | null
  taskInputs?: string | null
  guttmanSummary?: string | null
  highestVisibleItem?: string | null
  isSequential?: boolean
  completedAt?: Date | string | null
  studentId: string
  student: {
    name: string
    className: string
    age?: number | null
    gender: string
    schoolName: string
  }
  teacher: {
    name: string
    nip?: string | null
  }
}

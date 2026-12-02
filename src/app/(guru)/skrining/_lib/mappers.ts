import type {
  PrerequisiteCheck,
  ScreeningCategory,
  TaskInputRecord,
} from '@/lib/guttman-instrument'
import type { ScreeningPayload } from '../_services/screening-api'

export interface ScreeningFormInput {
  studentId: string
  category: ScreeningCategory
  prerequisiteData: PrerequisiteCheck
  taskInputs: TaskInputRecord
  taskProofNotes: string
  taskProofUrl?: string | null
  dailyIndication: string
  dailyGeneralNote: string
}

export function createScreeningPayload(
  input: ScreeningFormInput
): ScreeningPayload {
  return {
    studentId: input.studentId,
    category: input.category,
    prerequisiteData: input.prerequisiteData,
    taskInputs: input.taskInputs,
    taskProofNotes: input.taskProofNotes,
    taskProofUrl: input.taskProofUrl || null,
    dailyIndication: input.dailyIndication,
    dailyGeneralNote: input.dailyGeneralNote,
  }
}

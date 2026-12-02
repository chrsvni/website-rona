import type { PrerequisiteCheck } from '@/lib/guttman-instrument'

export interface ValidationResult {
  isValid: boolean
  message?: string
}

export function validateStep1(
  selectedStudentId: string,
  prerequisites: PrerequisiteCheck
): ValidationResult {
  if (!selectedStudentId || !selectedStudentId.trim()) {
    return {
      isValid: false,
      message: 'Pilih siswa terlebih dahulu untuk memulai skrining.',
    }
  }
  if (
    !prerequisites.normalVisionHearing ||
    !prerequisites.adequateInstruction ||
    !prerequisites.noLanguageBarrier
  ) {
    return {
      isValid: false,
      message:
        'Pastikan seluruh prasyarat dasar skrining (penglihatan/pendengaran normal, pembelajaran memadai, bahasa pengantar bukan hambatan) telah dipenuhi sebelum melanjutkan.',
    }
  }
  return { isValid: true }
}

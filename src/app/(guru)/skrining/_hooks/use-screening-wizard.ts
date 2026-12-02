'use client'

import { useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useStudents } from './use-students'
import { useScreeningForm } from './use-screening-form'
import { useSaveScreening } from './use-save-screening'
import { validateStep1 } from '../_lib/validation'
import { createScreeningPayload } from '../_lib/mappers'

export function useScreeningWizard() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [validationError, setValidationError] = useState<string | null>(null)

  const studentsState = useStudents()
  const formState = useScreeningForm()
  const saveState = useSaveScreening()

  const selectedStudentName = studentsState.selectedStudent?.name || 'Siswa'

  const guttmanPreview = useMemo(
    () => formState.computePreview(selectedStudentName),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      formState.category,
      formState.taskInputs,
      selectedStudentName,
    ]
  )

  function handleNext() {
    setValidationError(null)
    if (currentStep === 1) {
      const val = validateStep1(
        studentsState.selectedStudentId,
        formState.prerequisites
      )
      if (!val.isValid) {
        setValidationError(val.message || 'Lengkapi profil & prasyarat.')
        return
      }
      setCurrentStep(2)
    } else if (currentStep === 2) {
      setCurrentStep(3)
    } else if (currentStep === 3) {
      setCurrentStep(4)
    }
  }

  function handlePrev() {
    setValidationError(null)
    setCurrentStep((prev) => Math.max(1, prev - 1))
  }

  async function handleSave() {
    if (!studentsState.selectedStudentId) return

    const payload = createScreeningPayload({
      studentId: studentsState.selectedStudentId,
      category: formState.category,
      prerequisiteData: formState.prerequisites,
      taskInputs: formState.taskInputs,
      taskProofNotes: formState.taskProofNotes,
      taskProofUrl: formState.taskProofUrl,
      dailyIndication: formState.dailyIndication,
      dailyGeneralNote: formState.dailyGeneralNote,
    })

    await saveState.submitScreening(payload)
  }

  function handlePrint() {
    if (saveState.savedScreeningId) {
      router.push(`/skrining/hasil/${saveState.savedScreeningId}`)
    }
  }

  function handleReturnToStudents() {
    router.push('/siswa')
  }

  return {
    currentStep,
    setCurrentStep,
    validationError,
    handleNext,
    handlePrev,
    handleSave,
    handlePrint,
    handleReturnToStudents,
    studentsState,
    formState,
    saveState,
    guttmanPreview,
  }
}

export type ScreeningWizardReturn = ReturnType<typeof useScreeningWizard>

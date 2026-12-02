'use client'

import { useMemo, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import {
  calculateGuttmanScreening,
  createInitialTaskInputs,
  type DomainCode,
  type GuttmanScreeningResult,
  type PrerequisiteCheck,
  type ScreeningCategory,
  type TaskInputRecord,
} from '@/lib/guttman-instrument'
import { DEFAULT_PREREQUISITES } from '../_components/types'

export function useScreeningForm() {
  const searchParams = useSearchParams()
  const categoryParam = searchParams.get('category')
  const initialCategory: ScreeningCategory =
    categoryParam === 'DISGRAFIA' ||
    categoryParam === 'DISKALKULIA' ||
    categoryParam === 'KOMPREHENSIF'
      ? categoryParam
      : 'DISLEKSIA'

  const [category, setCategory] = useState<ScreeningCategory>(initialCategory)
  const [prerequisites, setPrerequisites] = useState<PrerequisiteCheck>(
    DEFAULT_PREREQUISITES
  )
  const [taskInputs, setTaskInputs] = useState<TaskInputRecord>(() =>
    createInitialTaskInputs(['DISLEKSIA', 'DISGRAFIA', 'DISKALKULIA'])
  )
  const [taskProofNotes, setTaskProofNotes] = useState('')
  const [taskProofUrl, setTaskProofUrl] = useState('')
  const [dailyIndication, setDailyIndication] = useState('')
  const [dailyGeneralNote, setDailyGeneralNote] = useState('')

  function handleCategoryChange(newCategory: ScreeningCategory) {
    setCategory(newCategory)
  }

  function updateTaskField(
    taskCode: string,
    fieldKey: string,
    value: number | boolean
  ) {
    setTaskInputs((prev) => ({
      ...prev,
      [taskCode]: {
        ...(prev[taskCode] ?? {}),
        [fieldKey]: value,
      },
    }))
  }

  const activeDomains: DomainCode[] = useMemo(
    () =>
      category === 'KOMPREHENSIF'
        ? ['DISLEKSIA', 'DISGRAFIA', 'DISKALKULIA']
        : [category],
    [category]
  )

  function computePreview(studentName: string): GuttmanScreeningResult {
    return calculateGuttmanScreening(category, taskInputs, studentName)
  }

  return {
    category,
    handleCategoryChange,
    activeDomains,
    prerequisites,
    setPrerequisites,
    taskInputs,
    updateTaskField,
    taskProofNotes,
    setTaskProofNotes,
    taskProofUrl,
    setTaskProofUrl,
    dailyIndication,
    setDailyIndication,
    dailyGeneralNote,
    setDailyGeneralNote,
    computePreview,
  }
}

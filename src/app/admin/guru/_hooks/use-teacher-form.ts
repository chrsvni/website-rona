'use client'

import { useState } from 'react'
import { generateReadablePassword } from '@/lib/password-utils'
import { CLASS_OPTIONS, type TeacherItem, type TeacherFormData } from '../_components/types'

export interface SubmittedCredentials {
  name: string
  email: string
  password: string
}

export function useTeacherForm() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState<TeacherFormData>({
    name: '',
    email: '',
    nip: '',
    schoolName: '',
    homeroomClass: CLASS_OPTIONS[0],
    password: '',
  })
  const [showPassword, setShowPassword] = useState(false)
  const [formSubmitting, setFormSubmitting] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)
  const [formSuccess, setFormSuccess] = useState<string | null>(null)
  const [formWarning, setFormWarning] = useState<string | null>(null)
  const [submittedCredentials, setSubmittedCredentials] =
    useState<SubmittedCredentials | null>(null)

  const resetFeedback = () => {
    setFormError(null)
    setFormSuccess(null)
    setFormWarning(null)
    setSubmittedCredentials(null)
  }

  const handleOpenAdd = () => {
    setEditingId(null)
    setFormData({
      name: '',
      email: '',
      nip: '',
      schoolName: '',
      homeroomClass: CLASS_OPTIONS[0],
      password: generateReadablePassword(),
    })
    setShowPassword(true)
    resetFeedback()
    setIsModalOpen(true)
  }

  const handleOpenEdit = (teacher: TeacherItem) => {
    setEditingId(teacher.id)
    setFormData({
      name: teacher.name || '',
      email: teacher.email || '',
      nip: teacher.nip || '',
      schoolName: teacher.schoolName || '',
      homeroomClass: teacher.homeroomClass || 'Kelas 3A',
      password: '',
    })
    setShowPassword(false)
    resetFeedback()
    setIsModalOpen(true)
  }

  const handleGeneratePassword = () => {
    const randomPass = generateReadablePassword()
    setFormData((prev) => ({ ...prev, password: randomPass }))
    setShowPassword(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    resetFeedback()
  }

  return {
    isModalOpen,
    setIsModalOpen,
    editingId,
    formData,
    setFormData,
    showPassword,
    setShowPassword,
    formSubmitting,
    setFormSubmitting,
    formError,
    setFormError,
    formSuccess,
    setFormSuccess,
    formWarning,
    setFormWarning,
    submittedCredentials,
    setSubmittedCredentials,
    resetFeedback,
    handleOpenAdd,
    handleOpenEdit,
    handleGeneratePassword,
    handleCloseModal,
  }
}

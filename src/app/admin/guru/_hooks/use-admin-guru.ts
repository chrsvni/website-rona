'use client'

import { useEffect, useRef } from 'react'
import { useTeacherFilter } from './use-teacher-filter'
import { useTeacherForm } from './use-teacher-form'
import { useTeacherMutations } from './use-teacher-mutations'

export function useAdminGuru() {
  const mutationState = useTeacherMutations()
  const filterState = useTeacherFilter(mutationState.teachers)
  const formState = useTeacherForm()
  const autoCloseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const clearAutoCloseTimer = () => {
    if (autoCloseTimerRef.current) {
      clearTimeout(autoCloseTimerRef.current)
      autoCloseTimerRef.current = null
    }
  }

  useEffect(() => {
    return () => clearAutoCloseTimer()
  }, [])

  const handleCloseModal = () => {
    clearAutoCloseTimer()
    formState.handleCloseModal()
  }

  const handleSubmitForm = async (e: React.FormEvent) => {
    e.preventDefault()
    clearAutoCloseTimer()
    formState.resetFeedback()
    formState.setFormSubmitting(true)

    try {
      const result = await mutationState.saveTeacher(
        formState.formData,
        formState.editingId
      )

      const emailStatus = result.emailNotification

      if (emailStatus?.sent) {
        formState.setFormSuccess(
          result.message ||
            `Akun guru berhasil ${result.isEdit ? 'diperbarui' : 'dibuat'} dan kredensial dikirim ke ${result.data.email}. Ingatkan guru untuk mengecek folder Inbox atau Spam.`
        )
        autoCloseTimerRef.current = setTimeout(() => {
          formState.handleCloseModal()
        }, 1800)
      } else if (emailStatus && !emailStatus.skipped) {
        // Akun berhasil disimpan di DB, namun email gagal terkirim — biarkan modal tetap terbuka agar admin bisa menyalin kredensial
        formState.setFormWarning(
          result.message ||
            'Akun guru berhasil disimpan, tetapi email otomatis gagal dikirim. Silakan salin kredensial di bawah ini.'
        )
        formState.setSubmittedCredentials({
          name: result.data.name,
          email: result.data.email,
          password: formState.formData.password.trim(),
        })
      } else {
        formState.setFormSuccess(
          result.message || 'Data akun guru berhasil diperbarui!'
        )
        autoCloseTimerRef.current = setTimeout(() => {
          formState.handleCloseModal()
        }, 1100)
      }
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Terjadi gangguan saat memproses data guru.'
      formState.setFormError(msg)
    } finally {
      formState.setFormSubmitting(false)
    }
  }

  return {
    filterState,
    formState: {
      ...formState,
      handleCloseModal,
    },
    mutationState,
    handleSubmitForm,
  }
}

export type AdminGuruReturn = ReturnType<typeof useAdminGuru>

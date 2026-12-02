'use client'

import { useEffect, useRef, useState } from 'react'
import {
  X,
  KeyRound,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle2,
  Lock,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { MIN_PASSWORD_LENGTH } from '@/lib/password-utils'

interface ChangePasswordModalProps {
  isOpen: boolean
  userName: string
  userEmail: string
  onClose: () => void
}

type FieldKey = 'current' | 'next' | 'confirm'

interface PasswordFieldConfig {
  key: FieldKey
  id: string
  label: string
  placeholder: string
}

const PASSWORD_FIELDS: PasswordFieldConfig[] = [
  {
    key: 'current',
    id: 'cp-current-password',
    label: 'Kata Sandi Saat Ini',
    placeholder: 'Masukkan kata sandi yang sedang digunakan',
  },
  {
    key: 'next',
    id: 'cp-new-password',
    label: 'Kata Sandi Baru',
    placeholder: `Minimal ${MIN_PASSWORD_LENGTH} karakter`,
  },
  {
    key: 'confirm',
    id: 'cp-confirm-password',
    label: 'Konfirmasi Kata Sandi Baru',
    placeholder: 'Ulangi kata sandi baru',
  },
]

export function ChangePasswordModal({
  isOpen,
  userName,
  userEmail,
  onClose,
}: ChangePasswordModalProps) {
  const [values, setValues] = useState<Record<FieldKey, string>>({
    current: '',
    next: '',
    confirm: '',
  })
  const [visibility, setVisibility] = useState<Record<FieldKey, boolean>>({
    current: false,
    next: false,
    confirm: false,
  })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const clearTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
  }

  useEffect(() => {
    return () => clearTimer()
  }, [])

  const resetAndClose = () => {
    clearTimer()
    setValues({ current: '', next: '', confirm: '' })
    setVisibility({ current: false, next: false, confirm: false })
    setError(null)
    setSuccess(null)
    onClose()
  }

  if (!isOpen) return null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    clearTimer()
    setError(null)
    setSuccess(null)

    const currentPassword = values.current.trim()
    const newPassword = values.next.trim()
    const confirmPassword = values.confirm.trim()

    if (!currentPassword) {
      setError('Kata sandi saat ini wajib diisi.')
      return
    }

    if (newPassword.length < MIN_PASSWORD_LENGTH) {
      setError(`Kata sandi baru minimal ${MIN_PASSWORD_LENGTH} karakter.`)
      return
    }

    if (newPassword !== confirmPassword) {
      setError('Konfirmasi kata sandi baru tidak cocok.')
      return
    }

    if (newPassword === currentPassword) {
      setError('Kata sandi baru harus berbeda dari kata sandi saat ini.')
      return
    }

    setSubmitting(true)
    try {
      const res = await fetch('/api/auth/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentPassword,
          newPassword,
          confirmPassword,
        }),
      })
      const data = await res.json()

      if (!res.ok || !data.success) {
        setError(data.error || 'Gagal memperbarui kata sandi.')
        return
      }

      setSuccess(
        data.message ||
          'Kata sandi berhasil diperbarui! Gunakan sandi baru saat login berikutnya.'
      )
      setValues({ current: '', next: '', confirm: '' })
      closeTimerRef.current = setTimeout(() => {
        resetAndClose()
      }, 1600)
    } catch {
      setError('Terjadi gangguan koneksi. Silakan coba lagi.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl border border-[#BDD8E9] space-y-5 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-[#BDD8E9]/50 pb-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-[#e8f3fa] border border-[#BDD8E9] flex items-center justify-center text-[#0A4174]">
              <KeyRound className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#001D39]">
                Ganti Kata Sandi
              </h3>
              <p className="text-[11px] text-[#49769F] truncate max-w-[230px]">
                {userName} ({userEmail})
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            className="p-1.5 rounded-full hover:bg-slate-100 text-[#49769F]"
            aria-label="Tutup"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {error && (
          <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
            <span>{success}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {PASSWORD_FIELDS.map((field) => {
            const isVisible = visibility[field.key]
            return (
              <div key={field.key} className="space-y-1.5">
                <Label
                  htmlFor={field.id}
                  className="text-xs font-semibold text-[#001D39]"
                >
                  {field.label} <span className="text-red-500">*</span>
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#49769F]" />
                  <Input
                    id={field.id}
                    type={isVisible ? 'text' : 'password'}
                    placeholder={field.placeholder}
                    value={values[field.key]}
                    onChange={(e) =>
                      setValues((prev) => ({
                        ...prev,
                        [field.key]: e.target.value,
                      }))
                    }
                    required
                    disabled={Boolean(success)}
                    className="pl-10 pr-10 h-10 rounded-xl text-xs bg-slate-50 border-[#BDD8E9]"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setVisibility((prev) => ({
                        ...prev,
                        [field.key]: !prev[field.key],
                      }))
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#49769F] hover:text-[#001D39]"
                    aria-label={
                      isVisible ? 'Sembunyikan sandi' : 'Lihat sandi'
                    }
                  >
                    {isVisible ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>
            )
          })}

          <div className="pt-3 border-t border-[#BDD8E9]/50 flex items-center justify-end gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={resetAndClose}
              className="h-10 rounded-xl text-xs font-semibold border-slate-300"
            >
              {success ? 'Tutup' : 'Batal'}
            </Button>
            {!success && (
              <Button
                type="submit"
                disabled={submitting}
                className="h-10 rounded-xl text-xs font-semibold bg-[#0A4174] hover:bg-[#001D39] text-white px-5 shadow-md flex items-center gap-2"
              >
                {submitting ? (
                  <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <span>Simpan Kata Sandi</span>
                )}
              </Button>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}

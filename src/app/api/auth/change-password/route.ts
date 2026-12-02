import { NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { prisma } from '@/lib/prisma'
import { getServerSession } from '@/lib/auth'
import { MIN_PASSWORD_LENGTH } from '@/lib/password-utils'

async function verifyPassword(
  plainPassword: string,
  storedPassword: string
): Promise<boolean> {
  const isBcryptHash =
    storedPassword.startsWith('$2a$') ||
    storedPassword.startsWith('$2b$') ||
    storedPassword.startsWith('$2y$')

  if (isBcryptHash) {
    return bcrypt.compare(plainPassword, storedPassword)
  }
  return plainPassword === storedPassword
}

/**
 * Mengubah kata sandi pengguna yang sedang login setelah memverifikasi kata sandi saat ini.
 */
export async function POST(request: Request) {
  try {
    const session = await getServerSession()
    if (!session) {
      return NextResponse.json(
        {
          success: false,
          error: 'Sesi login tidak ditemukan. Silakan login kembali.',
        },
        { status: 401 }
      )
    }

    const body = await request.json()
    const currentPassword =
      typeof body.currentPassword === 'string'
        ? body.currentPassword.trim()
        : ''
    const newPassword =
      typeof body.newPassword === 'string' ? body.newPassword.trim() : ''
    const confirmPassword =
      typeof body.confirmPassword === 'string'
        ? body.confirmPassword.trim()
        : ''

    if (!currentPassword) {
      return NextResponse.json(
        { success: false, error: 'Kata sandi saat ini wajib diisi.' },
        { status: 400 }
      )
    }

    if (!newPassword || newPassword.length < MIN_PASSWORD_LENGTH) {
      return NextResponse.json(
        {
          success: false,
          error: `Kata sandi baru minimal ${MIN_PASSWORD_LENGTH} karakter.`,
        },
        { status: 400 }
      )
    }

    if (newPassword !== confirmPassword) {
      return NextResponse.json(
        {
          success: false,
          error: 'Konfirmasi kata sandi baru tidak cocok.',
        },
        { status: 400 }
      )
    }

    if (newPassword === currentPassword) {
      return NextResponse.json(
        {
          success: false,
          error: 'Kata sandi baru harus berbeda dari kata sandi saat ini.',
        },
        { status: 400 }
      )
    }

    const user = await prisma.user.findUnique({
      where: { id: session.id },
      select: { id: true, password: true },
    })

    if (!user) {
      return NextResponse.json(
        { success: false, error: 'Akun pengguna tidak ditemukan.' },
        { status: 404 }
      )
    }

    const isCurrentValid = await verifyPassword(currentPassword, user.password)
    if (!isCurrentValid) {
      return NextResponse.json(
        { success: false, error: 'Kata sandi saat ini tidak sesuai.' },
        { status: 400 }
      )
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10)
    await prisma.user.update({
      where: { id: user.id },
      data: { password: hashedPassword },
    })

    return NextResponse.json({
      success: true,
      message:
        'Kata sandi berhasil diperbarui. Gunakan kata sandi baru saat login berikutnya.',
    })
  } catch (error) {
    console.error('Error changing password:', error)
    const message =
      error instanceof Error
        ? error.message
        : 'Gagal memperbarui kata sandi.'
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    )
  }
}

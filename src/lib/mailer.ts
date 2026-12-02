import nodemailer from 'nodemailer'

export type TeacherCredentialEmailType = 'ACCOUNT_CREATED' | 'PASSWORD_RESET'

export interface SendTeacherCredentialsParams {
  type: TeacherCredentialEmailType
  to: string
  name: string
  email: string
  password: string
  nip?: string | null
  schoolName?: string | null
  homeroomClass?: string | null
  loginUrl: string
}

export interface EmailSendResult {
  sent: boolean
  configured: boolean
  reason?: string
}

interface SmtpConfig {
  host: string
  port: number
  secure: boolean
  user: string
  pass: string
  from: string
}

function getSmtpConfig(): SmtpConfig | null {
  const user = (process.env.SMTP_USER || process.env.GMAIL_USER || '').trim()
  const rawPass = process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD || ''
  // Google App Password sering disalin dengan spasi pemisah 4 karakter
  const pass = rawPass.replace(/\s+/g, '').trim()

  if (!user || !pass) {
    return null
  }

  const host = (process.env.SMTP_HOST || 'smtp.gmail.com').trim()
  const parsedPort = Number(process.env.SMTP_PORT || '465')
  const port = Number.isFinite(parsedPort) && parsedPort > 0 ? parsedPort : 465
  const secure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === 'true'
      : port === 465
  const from = (process.env.SMTP_FROM || `RONA Diagnostik <${user}>`).trim()

  return { host, port, secure, user, pass, from }
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

/**
 * Menentukan URL login aplikasi dari environment atau header request yang masuk.
 */
export function resolveLoginUrl(request: Request): string {
  const configuredBase = (
    process.env.NEXT_PUBLIC_APP_URL ||
    process.env.APP_URL ||
    ''
  )
    .trim()
    .replace(/\/+$/, '')

  if (configuredBase) {
    return `${configuredBase}/login`
  }

  const forwardedHost = request.headers.get('x-forwarded-host')
  const host = forwardedHost || request.headers.get('host')
  if (host) {
    const proto =
      request.headers.get('x-forwarded-proto') ||
      (host.startsWith('localhost') || host.startsWith('127.0.0.1')
        ? 'http'
        : 'https')
    return `${proto}://${host}/login`
  }

  try {
    return `${new URL(request.url).origin}/login`
  } catch {
    return '/login'
  }
}

function buildCredentialsEmailContent(params: SendTeacherCredentialsParams): {
  subject: string
  text: string
  html: string
} {
  const isReset = params.type === 'PASSWORD_RESET'
  const subject = isReset
    ? 'Kata Sandi Akun Guru RONA Anda Diperbarui'
    : 'Akun Guru RONA Anda Telah Aktif — Informasi Login'

  const safeName = escapeHtml(params.name)
  const safeEmail = escapeHtml(params.email)
  const safePassword = escapeHtml(params.password)
  const safeNip = params.nip ? escapeHtml(params.nip) : null
  const safeSchool = escapeHtml(params.schoolName || 'SD Negeri Binaan')
  const safeClass = escapeHtml(params.homeroomClass || '-')
  const safeLoginUrl = escapeHtml(params.loginUrl)

  const headline = isReset
    ? 'Kata Sandi Akun Guru Diperbarui'
    : 'Selamat Bergabung di RONA Diagnostik'
  const intro = isReset
    ? 'Administrator telah memperbarui kata sandi akun Guru Anda di sistem RONA. Gunakan kredensial terbaru di bawah ini untuk masuk ke portal:'
    : 'Akun Guru Anda di sistem RONA (Deteksi Dini Kesulitan Belajar Siswa) telah diterbitkan oleh Administrator dan siap digunakan.'

  const textLines = [
    `Halo ${params.name},`,
    '',
    intro,
    '',
    `Sekolah      : ${params.schoolName || 'SD Negeri Binaan'}`,
    `Wali Kelas   : ${params.homeroomClass || '-'}`,
    `Username     : ${params.email}`,
    ...(params.nip ? [`NIP (Alternatif Login): ${params.nip}`] : []),
    `Kata Sandi   : ${params.password}`,
    `Link Login   : ${params.loginUrl}`,
    '',
    'Demi keamanan akun Anda, harap segera ganti kata sandi melalui menu "Ganti Sandi" di pojok kanan atas setelah berhasil login.',
    '',
    'Salam hangat,',
    'Tim Administrator RONA Diagnostik',
  ]

  const nipRowHtml = safeNip
    ? `
      <tr>
        <td style="padding: 8px 0; color: #49769F; font-size: 13px; width: 150px;">NIP (Alternatif Login)</td>
        <td style="padding: 8px 0; color: #001D39; font-size: 13px; font-weight: 600; font-family: monospace;">${safeNip}</td>
      </tr>
    `
    : ''

  const html = `
<!DOCTYPE html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(subject)}</title>
  </head>
  <body style="margin: 0; padding: 0; background-color: #f4f8fb; font-family: 'Segoe UI', Arial, sans-serif; color: #001D39;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="padding: 32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width: 560px; background-color: #ffffff; border-radius: 20px; border: 1px solid #BDD8E9; overflow: hidden; box-shadow: 0 8px 24px rgba(10, 65, 116, 0.08);">
            <tr>
              <td style="background: linear-gradient(135deg, #001D39 0%, #0A4174 60%, #4E8EA2 100%); padding: 28px 32px; color: #ffffff;">
                <div style="font-size: 11px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; color: #BDD8E9; margin-bottom: 6px;">
                  RONA DIAGNOSTIK
                </div>
                <h1 style="margin: 0; font-size: 20px; font-weight: 800; line-height: 1.3;">
                  ${headline}
                </h1>
              </td>
            </tr>
            <tr>
              <td style="padding: 28px 32px;">
                <p style="margin: 0 0 12px; font-size: 14px; line-height: 1.6;">
                  Halo <strong>${safeName}</strong>,
                </p>
                <p style="margin: 0 0 20px; font-size: 14px; line-height: 1.6; color: #334e68;">
                  ${intro}
                </p>

                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #f4f8fb; border: 1px solid #BDD8E9; border-radius: 14px; padding: 16px 20px; margin-bottom: 20px;">
                  <tr>
                    <td style="padding: 8px 0; color: #49769F; font-size: 13px; width: 150px;">Unit Sekolah</td>
                    <td style="padding: 8px 0; color: #001D39; font-size: 13px; font-weight: 600;">${safeSchool}</td>
                  </tr>
                  <tr>
                    <td style="padding: 8px 0; color: #49769F; font-size: 13px;">Penugasan Wali Kelas</td>
                    <td style="padding: 8px 0; color: #001D39; font-size: 13px; font-weight: 600;">Wali ${safeClass}</td>
                  </tr>
                  <tr>
                    <td colspan="2" style="border-top: 1px dashed #BDD8E9; padding-top: 8px;"></td>
                  </tr>
                  <tr>
                    <td style="padding: 8px 0; color: #49769F; font-size: 13px;">Username (Email)</td>
                    <td style="padding: 8px 0; color: #0A4174; font-size: 14px; font-weight: 700;">${safeEmail}</td>
                  </tr>
                  ${nipRowHtml}
                  <tr>
                    <td style="padding: 8px 0; color: #49769F; font-size: 13px;">Kata Sandi ${isReset ? 'Baru' : 'Awal'}</td>
                    <td style="padding: 8px 0;">
                      <span style="display: inline-block; background-color: #ffffff; border: 1px solid #7BBDE8; border-radius: 8px; padding: 4px 10px; font-family: 'Consolas', monospace; font-size: 14px; font-weight: 700; color: #001D39;">
                        ${safePassword}
                      </span>
                    </td>
                  </tr>
                </table>

                <div style="text-align: center; margin: 24px 0;">
                  <a href="${safeLoginUrl}" style="display: inline-block; background-color: #0A4174; color: #ffffff; text-decoration: none; font-size: 14px; font-weight: 700; padding: 12px 28px; border-radius: 12px;">
                    Masuk ke Portal RONA
                  </a>
                </div>

                <div style="background-color: #fffbeb; border: 1px solid #fde68a; border-radius: 12px; padding: 12px 16px; font-size: 12px; line-height: 1.5; color: #92400e;">
                  <strong>Catatan Keamanan:</strong> Demi menjaga kerahasiaan akun Anda, segera ubah kata sandi setelah berhasil login melalui tombol <strong>Ganti Sandi</strong> di bilah navigasi atas.
                </div>
              </td>
            </tr>
            <tr>
              <td style="padding: 16px 32px 24px; border-top: 1px solid #e8f3fa; font-size: 11px; color: #49769F; text-align: center;">
                Email ini dikirim otomatis oleh sistem RONA Diagnostik. Mohon tidak membagikan kata sandi Anda kepada pihak lain.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>
  `.trim()

  return {
    subject,
    text: textLines.join('\n'),
    html,
  }
}

/**
 * Mengirim email kredensial akun guru melalui SMTP (misal Gmail App Password).
 * Gagal kirim email tidak menggagalkan pembuatan akun, melainkan mengembalikan status kegagalan agar UI dapat memberi tahu admin.
 */
export async function sendTeacherCredentialsEmail(
  params: SendTeacherCredentialsParams
): Promise<EmailSendResult> {
  const config = getSmtpConfig()
  if (!config) {
    console.warn(
      '[Mailer] Konfigurasi SMTP belum lengkap (SMTP_USER / SMTP_PASS belum diisi di .env). Email kredensial tidak dikirim.'
    )
    return {
      sent: false,
      configured: false,
      reason:
        'Konfigurasi SMTP email belum diatur di .env (SMTP_USER / SMTP_PASS).',
    }
  }

  try {
    const transporter = nodemailer.createTransport({
      host: config.host,
      port: config.port,
      secure: config.secure,
      auth: {
        user: config.user,
        pass: config.pass,
      },
    })

    const content = buildCredentialsEmailContent(params)

    await transporter.sendMail({
      from: config.from,
      to: params.to,
      subject: content.subject,
      text: content.text,
      html: content.html,
    })

    return {
      sent: true,
      configured: true,
    }
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : 'Terjadi kesalahan pada server SMTP saat mengirim email.'
    console.error('[Mailer] Gagal mengirim email kredensial guru:', error)
    return {
      sent: false,
      configured: true,
      reason: message,
    }
  }
}

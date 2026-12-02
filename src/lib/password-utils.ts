export const MIN_PASSWORD_LENGTH = 6

const UPPERCASE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ'
const LOWERCASE_CHARS = 'abcdefghijkmnpqrstuvwxyz'
const DIGIT_CHARS = '23456789'
const ALL_READABLE_CHARS = `${UPPERCASE_CHARS}${LOWERCASE_CHARS}${DIGIT_CHARS}`

function getRandomInt(max: number): number {
  if (
    typeof globalThis.crypto !== 'undefined' &&
    typeof globalThis.crypto.getRandomValues === 'function'
  ) {
    const buf = new Uint32Array(1)
    globalThis.crypto.getRandomValues(buf)
    return buf[0] % max
  }
  return Math.floor(Math.random() * max)
}

function pickRandomChar(charset: string): string {
  return charset.charAt(getRandomInt(charset.length))
}

/**
 * Menghasilkan kata sandi acak yang mudah dibaca (tanpa karakter ambigu seperti 0/O, 1/l/I)
 * namun tetap memuat huruf besar, huruf kecil, dan angka.
 */
export function generateReadablePassword(length = 10): string {
  const targetLength = Math.max(length, MIN_PASSWORD_LENGTH)
  const chars = [
    pickRandomChar(UPPERCASE_CHARS),
    pickRandomChar(LOWERCASE_CHARS),
    pickRandomChar(DIGIT_CHARS),
  ]

  while (chars.length < targetLength) {
    chars.push(pickRandomChar(ALL_READABLE_CHARS))
  }

  for (let i = chars.length - 1; i > 0; i--) {
    const j = getRandomInt(i + 1)
    const temp = chars[i]
    chars[i] = chars[j]
    chars[j] = temp
  }

  return chars.join('')
}

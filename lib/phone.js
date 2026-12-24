/**
 * Normalise an Indian phone number to international digits without '+'.
 * CMS values may be stored as 10-digit, 0-prefixed, +91-prefixed, or spaced.
 * Examples: 9047777936 -> 919047777936; 09047777936 -> 919047777936.
 */
export function normalizeIndianPhone(value) {
  let digits = String(value ?? '').replace(/\D/g, '')

  if (digits.length === 11 && digits.startsWith('0')) {
    digits = digits.slice(1)
  }

  if (digits.length === 10) {
    digits = `91${digits}`
  }

  return digits
}

export function telHref(value) {
  const digits = normalizeIndianPhone(value)
  return digits ? `tel:+${digits}` : 'tel:'
}

export function whatsappHref(value, text) {
  const digits = normalizeIndianPhone(value)
  const base = `https://wa.me/${digits}`
  return text ? `${base}?text=${encodeURIComponent(text)}` : base
}

export function whatsappApiHref(value, text) {
  const digits = normalizeIndianPhone(value)
  const params = new URLSearchParams({ phone: digits })
  if (text) params.set('text', text)
  return `https://api.whatsapp.com/send?${params.toString()}`
}

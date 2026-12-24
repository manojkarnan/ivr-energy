const CANONICAL_SITE_URL = 'https://www.ivrenergy.com'

function normalizeSiteUrl(value) {
  if (!value) return CANONICAL_SITE_URL

  try {
    const url = new URL(value)
    if (url.hostname === 'ivrenergy.com' || url.hostname === 'www.ivrenergy.com') {
      return CANONICAL_SITE_URL
    }
    url.protocol = 'https:'
    return url.origin
  } catch {
    return CANONICAL_SITE_URL
  }
}

export const siteUrl = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL)
export default siteUrl

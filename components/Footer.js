'use client'

import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'
import { Phone, Mail, MapPin, Linkedin, Instagram, Facebook, Youtube, MessageCircle, ArrowUpRight } from 'lucide-react'
import { companyNAP } from '@/data/companyStats'

const QUICK_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Solutions', href: '/#solutions' },
  { label: 'Projects', href: '/projects' },
  { label: 'Blog', href: '/blog' },
  { label: 'FAQs', href: '/faqs' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

const SOLAR_CAPACITIES = [
  { label: '3 kW Solar System', href: '/3kw-solar-system-chennai' },
  { label: '4 kW Solar System', href: '/services/4kw-solar-system' },
  { label: '5 kW Solar System', href: '/5kw-solar-system-chennai' },
  { label: '10 kW+ Solar System', href: '/services/10kw-solar-system' },
  { label: 'Solar Price List 2026', href: '/solar-panel-price-chennai' },
  { label: 'Solar Subsidy Guide', href: '/solar-subsidy-chennai' },
]

const SERVICES_LIST = [
  { label: 'Solar Panel Installation', href: '/solar-panel-installation-chennai' },
  { label: 'Residential Rooftop Solar', href: '/residential-solar-chennai' },
  { label: 'Commercial Solar Rooftop', href: '/commercial-solar-chennai' },
  { label: 'Industrial Solar Plants', href: '/industrial-solar-chennai' },
  { label: 'PM Surya Ghar Subsidy', href: '/pm-surya-ghar-chennai' },
  { label: 'TANGEDCO Net Metering', href: '/solar-net-metering-tamil-nadu' },
]

export default function Footer({ content }) {
  const router = useRouter()
  const pathname = usePathname()
  const isHomePage = pathname === '/'
  const phoneDisplay = content?.contact?.phone || companyNAP.phone
  const phoneRaw = content?.contact?.phoneRaw || companyNAP.phoneRaw
  const secondaryPhoneDisplay = content?.contact?.secondaryPhone || companyNAP.secondaryPhone
  const secondaryPhoneRaw = content?.contact?.secondaryPhoneRaw || companyNAP.secondaryPhoneRaw
  const email = content?.contact?.email || companyNAP.primaryEmail
  const secondaryEmail = content?.contact?.secondaryEmail || companyNAP.secondaryEmail
  const instagram = content?.contact?.instagram || 'https://www.instagram.com/ivrenergy/'
  const linkedin = content?.contact?.linkedin || 'https://www.linkedin.com/company/ivr-energy'
  const facebook = content?.contact?.facebook || ''
  const youtube = content?.contact?.youtube || ''
  const gstNumber = content?.contact?.gstNumber || companyNAP.gstNumber
  const rawAddress =
    content?.contact?.address ||
    companyNAP.address.multiline
  const address = rawAddress.replace(
    /Chennai,\s*Tamil Nadu\s*-?\s*600128\.?/i,
    'Chennai, Tamil Nadu - 600128.'
  )
  const secondaryAddressTitle = content?.contact?.secondaryAddressTitle || 'Hosur Regional Office'
  const rawSecondaryAddress = content?.contact?.secondaryAddress || 'Lig 226, Phase-X,\nRayakottai Road,\nHudco, Hosur,\nKrishnagiri, Tamilnadu - 635109.'
  const secondaryAddress = rawSecondaryAddress
    .replace(/,\s*Rayakottai Road,?\s*/i, ',\nRayakottai Road,\n')
    .replace(/,\s*Krishnagiri(?:\s*,\s*Tamil\s*nadu)?\s*-?\s*635109\.?/i, ',\nKrishnagiri, Tamilnadu - 635109.')
    .replace(/\n{2,}/g, '\n')
  const secondaryAddressPhone = ''

  return (
    <footer className="py-10 px-4 sm:px-6 lg:px-8 bg-black font-sans">
      <div className="mx-auto max-w-7xl rounded-[32px] bg-black text-white p-8 sm:p-12 md:p-16 border border-neutral-800 shadow-2xl relative overflow-hidden">
        {/* 5-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 relative z-10">
          {/* Col 1: Quick Links */}
          <div>
            <h3 className="text-base font-bold text-white tracking-wide mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
              {isHomePage && (
                <li>
                  <button
                    type="button"
                    onDoubleClick={() => router.push('/adminivr')}
                    className="hover:text-[#D71920] transition-colors text-xs text-neutral-500 cursor-pointer select-none text-left bg-transparent border-0 p-0"
                    title="Double click to open Admin Panel"
                  >
                    Admin Panel
                  </button>
                </li>
              )}
            </ul>
          </div>

          {/* Col 2: Solar System Capacities (3kW, 4kW, 5kW, 10kW+) */}
          <div>
            <h3 className="text-base font-bold text-white tracking-wide mb-4">Solar Capacities</h3>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              {SOLAR_CAPACITIES.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Solar EPC Solutions */}
          <div>
            <h3 className="text-base font-bold text-white tracking-wide mb-4">Solar EPC Solutions</h3>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              {SERVICES_LIST.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Sales & Support Enquiries & Primary Chennai Head Office */}
          <div className="flex flex-col">
            <div className="min-h-[140px]">
              <h3 className="text-base font-bold text-white tracking-wide mb-2">Sales & Support</h3>
              <ul className="list-none p-0 m-0 space-y-1">
                <li>
                  <a href={`mailto:${email}`} className="text-sm text-neutral-300 hover:text-white transition-colors block break-all">
                    {email}
                  </a>
                </li>{' '}
                {secondaryEmail && (
                  <li>
                    <a href={`mailto:${secondaryEmail}`} className="text-sm text-neutral-300 hover:text-white transition-colors block break-all">
                      {secondaryEmail}
                    </a>
                  </li>
                )}
              </ul>
              <a href={`tel:+${phoneRaw}`} className="text-sm text-white font-semibold hover:underline block mt-1.5">
                {phoneDisplay}
              </a>
              {secondaryPhoneDisplay && (
                <a href={`tel:+${secondaryPhoneRaw}`} className="text-sm text-white font-semibold hover:underline block mt-1">
                  {secondaryPhoneDisplay}
                </a>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-neutral-800">
              <h3 className="text-base font-bold text-white tracking-wide mb-1.5 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D71920]" />
                {secondaryAddress ? 'Chennai Head Office' : 'Our Office'}
              </h3>
              <address className="not-italic text-xs text-neutral-400 leading-relaxed whitespace-pre-line">
                {address}
              </address>
            </div>
          </div>

          {/* Col 5: Connect & Secondary / Branch Office (Parallel on Right Side) */}
          <div className="flex flex-col">
            <div className="min-h-[140px]">
              <h3 className="text-base font-bold text-white tracking-wide mb-3">Connect</h3>
              <div className="flex flex-wrap items-center gap-2.5">
                {instagram && (
                  <a
                    href={instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white hover:bg-gradient-to-tr hover:from-amber-500 hover:via-rose-500 hover:to-purple-600 transition-all hover:scale-105"
                    aria-label="Instagram"
                    title="Instagram"
                  >
                    <Instagram className="h-4 w-4" />
                  </a>
                )}
                {linkedin && (
                  <a
                    href={linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white hover:bg-[#0A66C2] transition-all hover:scale-105"
                    aria-label="LinkedIn"
                    title="LinkedIn"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                )}
                <a
                  href={`https://wa.me/${phoneRaw}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white hover:bg-[#25D366] hover:shadow-lg hover:shadow-[#25D366]/30 transition-all hover:scale-105"
                  aria-label="WhatsApp"
                  title="WhatsApp"
                >
                  <MessageCircle className="h-4 w-4" />
                </a>
                {facebook && (
                  <a
                    href={facebook}
                    target="_blank"
                    rel="noreferrer"
                    className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white hover:bg-[#1877F2] transition-all hover:scale-105"
                    aria-label="Facebook"
                    title="Facebook"
                  >
                    <Facebook className="h-4 w-4" />
                  </a>
                )}
                {youtube && (
                  <a
                    href={youtube}
                    target="_blank"
                    rel="noreferrer"
                    className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white hover:bg-[#FF0000] transition-all hover:scale-105"
                    aria-label="YouTube"
                    title="YouTube"
                  >
                    <Youtube className="h-4 w-4" />
                  </a>
                )}
              </div>
              {gstNumber && (
                <div className="mt-3 text-xs text-neutral-400">
                  GST: <span className="text-neutral-300 font-mono font-medium">{gstNumber}</span>
                </div>
              )}
            </div>

            {/* Secondary / Branch Office (Parallel Right Side Below Connect) */}
            {secondaryAddress && (
              <div className="mt-6 pt-4 border-t border-neutral-800">
                <h3 className="text-base font-bold text-white tracking-wide mb-1.5 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D71920]" />
                  {secondaryAddressTitle || 'Branch Office'}
                </h3>
                <p className="text-xs text-neutral-400 leading-relaxed whitespace-pre-line">
                  {secondaryAddress}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Divider & Copyright Meta */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-400 relative z-10">
          <div>© 2026 — IVR Energy</div>
          <div className="text-neutral-500">Powering India with Clean & Sustainable Solar Energy</div>
          <div className="flex items-center gap-4">
            <Link href="/terms" className="hover:text-white cursor-pointer transition-colors">Terms & Conditions</Link>
            <span>•</span>
            <Link href="/privacy" className="hover:text-white cursor-pointer transition-colors">Privacy Policy</Link>
          </div>
        </div>

        {/* Giant Display Brand Logo Typography Watermark */}
        <div className="mt-6 pt-4 border-t border-white/5 text-center relative z-10 overflow-hidden">
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-b from-white/20 via-white/10 to-transparent uppercase select-none leading-none py-2">
            IVR ENERGY
          </h1>
        </div>
      </div>
    </footer>
  )
}

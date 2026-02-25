import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { Inter } from 'next/font/google'
import {
  Menu,
  Phone,
  ChevronDown,
  Wrench,
  BadgePercent,
  Star,
  CircleHelp,
  Mail,
  Clock3,
} from 'lucide-react'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Duke Street Coastal Auto Repair | Alexandria, VA',
  description:
    'Trusted auto repair in Alexandria, VA. Oil changes, inspections, brakes, diagnostics and more.',
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AutoRepair',
  name: 'Duke Street Coastal Auto Repair',
  url: 'https://dukestreetautorepair.com',
  telephone: '+17037515242',
  email: 'dukestreetcoastal@outlook.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '2838 Duke Street',
    addressLocality: 'Alexandria',
    addressRegion: 'VA',
    postalCode: '22314',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:00',
      closes: '17:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Saturday',
      opens: '08:00',
      closes: '15:00',
    },
  ],
  priceRange: '$$',
}

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/specials', label: 'Specials' },
  { href: '/gas-station', label: 'Gas Station' },
  { href: '/reviews', label: 'Reviews' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

const serviceLinks = [
  { href: '/services', label: 'All Services' },
  { href: '/services/safety-inspection', label: 'Virginia Safety Inspection' },
  { href: '/services/brake-repair', label: 'Brake Repair' },
  { href: '/services/tire-rotation', label: 'Tire Rotation & Balancing' },
  { href: '/services/engine-diagnostics', label: 'Engine Diagnostics' },
  { href: '/services/battery-replacement', label: 'Battery Replacement' },
  { href: '/services/ac-repair', label: 'AC Repair' },
  { href: '/services/transmission', label: 'Transmission Service' },
  { href: '/services/oil-change', label: 'Oil Change' },
]

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.className} bg-white text-[#1a1a1a]`}>
        <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
            <Link href="/" className="flex min-w-0 items-center gap-3">
              <Image
                src="/images/logo/logo.jpeg"
                alt="Duke Street Coastal Auto Repair"
                width={88}
                height={88}
                className="rounded-sm"
              />
              <span className="truncate text-sm font-bold text-[#1a2b4a] sm:text-base">
                Duke Street Coastal Auto Repair
              </span>
            </Link>

            <nav className="hidden items-center gap-6 lg:flex">
              <Link
                href="/"
                className="text-sm font-medium text-[#1a2b4a] transition hover:text-[#c0392b]"
              >
                Home
              </Link>

              <div className="group relative">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1 text-sm font-medium text-[#1a2b4a] transition hover:text-[#c0392b]"
                >
                  Services
                  <ChevronDown size={14} />
                </Link>
                <div className="invisible absolute left-0 top-7 z-50 w-64 rounded-md border border-slate-200 bg-white p-2 opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  {serviceLinks.map((service) => (
                    <Link
                      key={service.href}
                      href={service.href}
                      className="block rounded-md px-3 py-2 text-sm text-[#1a2b4a] hover:bg-slate-50 hover:text-[#c0392b]"
                    >
                      {service.label}
                    </Link>
                  ))}
                </div>
              </div>

              {navLinks
                .filter((link) => link.href !== '/')
                .map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-sm font-medium text-[#1a2b4a] transition hover:text-[#c0392b]"
                  >
                    {link.label}
                  </Link>
                ))}
            </nav>

            <div className="hidden items-center gap-3 lg:flex">
              <a
                href="tel:+17037515242"
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#1a2b4a] hover:text-[#c0392b]"
              >
                <Phone size={16} />
                (703) 751-5242
              </a>
              <Link
                href="/contact"
                className="rounded-md bg-[#c0392b] px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
              >
                Schedule Service
              </Link>
            </div>

            <details className="relative lg:hidden">
              <summary className="list-none rounded-md border border-slate-300 p-2 text-[#1a2b4a] marker:content-['']">
                <Menu size={20} />
              </summary>
              <div className="absolute right-0 top-12 w-72 rounded-lg border border-slate-200 bg-white p-3 shadow-lg">
                <a
                  href="tel:+17037515242"
                  className="mb-3 inline-flex w-full items-center justify-center gap-2 rounded-md bg-slate-100 px-3 py-2 text-sm font-semibold text-[#1a2b4a]"
                >
                  <Phone size={16} />
                  (703) 751-5242
                </a>
                <Link
                  href="/contact"
                  className="mb-3 block rounded-md bg-[#c0392b] px-3 py-2 text-center text-sm font-semibold text-white"
                >
                  Schedule Service
                </Link>
                <div className="space-y-1">
                  <Link
                    href="/"
                    className="block rounded-md px-3 py-2 text-sm font-medium text-[#1a2b4a] hover:bg-slate-50"
                  >
                    Home
                  </Link>

                  <Link
                    href="/services"
                    className="block rounded-md px-3 py-2 text-sm font-medium text-[#1a2b4a] hover:bg-slate-50"
                  >
                    Services
                  </Link>
                  <div className="ml-3 space-y-1 border-l border-slate-200 pl-3">
                    {serviceLinks
                      .filter((service) => service.href !== '/services')
                      .map((service) => (
                        <Link
                          key={`mobile-service-${service.href}`}
                          href={service.href}
                          className="block rounded-md px-2 py-1 text-xs font-medium text-[#1a2b4a] hover:bg-slate-50"
                        >
                          {service.label}
                        </Link>
                      ))}
                  </div>

                  {navLinks
                    .filter((link) => link.href !== '/' && link.href !== '/services')
                    .map((link) => (
                    <Link
                      key={`mobile-${link.href}`}
                      href={link.href}
                      className="block rounded-md px-3 py-2 text-sm font-medium text-[#1a2b4a] hover:bg-slate-50"
                    >
                      {link.label}
                    </Link>
                    ))}
                </div>
              </div>
            </details>
          </div>
        </header>

        <main>{children}</main>

        <footer className="mt-16 border-t border-slate-200 bg-white">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:grid-cols-2 lg:grid-cols-4">
            <section className="space-y-2">
              <h2 className="text-base font-bold text-[#1a2b4a]">Duke Street Coastal Auto Repair</h2>
              <p className="text-sm">2838 Duke Street, Alexandria, VA 22314</p>
              <p className="text-sm">
                Phone:{' '}
                <a href="tel:+17037515242" className="font-semibold text-[#1a2b4a] hover:text-[#c0392b]">
                  (703) 751-5242
                </a>
              </p>
              <p className="text-sm">dukestreetcoastal@outlook.com</p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-[#1a2b4a]">Hours</h2>
              <p className="inline-flex items-start gap-2 text-sm">
                <Clock3 size={16} className="mt-0.5 text-[#c0392b]" />
                <span>
                  Mon–Fri 8AM–5PM
                  <br />
                  Sat 8AM–3PM
                  <br />
                  Sun Closed
                </span>
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-[#1a2b4a]">Quick Links</h2>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/services" className="inline-flex items-center gap-2 hover:text-[#c0392b]">
                    <Wrench size={14} /> Services
                  </Link>
                </li>
                <li>
                  <Link href="/specials" className="inline-flex items-center gap-2 hover:text-[#c0392b]">
                    <BadgePercent size={14} /> Specials
                  </Link>
                </li>
                <li>
                  <Link href="/reviews" className="inline-flex items-center gap-2 hover:text-[#c0392b]">
                    <Star size={14} /> Reviews
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="inline-flex items-center gap-2 hover:text-[#c0392b]">
                    <CircleHelp size={14} /> About
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="inline-flex items-center gap-2 hover:text-[#c0392b]">
                    <Mail size={14} /> Contact
                  </Link>
                </li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-[#1a2b4a]">Find Us</h2>
              <iframe
                title="Google Maps placeholder for 2838 Duke Street Alexandria VA 22314"
                src="https://maps.google.com/maps?q=2838%20Duke%20Street%20Alexandria%20VA%2022314&t=&z=14&ie=UTF8&iwloc=&output=embed"
                className="h-40 w-full rounded-md border border-slate-200"
                loading="lazy"
              />
            </section>
          </div>

          <div className="border-t border-slate-200 py-4 text-center text-sm text-slate-600">
            © 2025 Duke Street Coastal Auto Repair. All rights reserved.
          </div>
        </footer>
      </body>
    </html>
  )
}
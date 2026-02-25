import Link from 'next/link'
import {
  ClipboardCheck,
  AlertCircle,
  RotateCcw,
  Zap,
  Battery,
  Wind,
  Cog,
} from 'lucide-react'

export const metadata = {
  title: 'Auto Repair Services in Alexandria, VA | Duke Street Coastal',
  description:
    'Full-service auto repair in Alexandria, VA. Safety inspections, brake repair, AC service, engine diagnostics & more. Trusted by Alexandria drivers. Call (703) 751-5242.',
}

export default function ServicesPage() {
  const services = [
    {
      name: 'Virginia Safety Inspection',
      description:
        'Our Virginia Safety Inspection service is performed by trained technicians who follow all current state requirements. We provide a clear checklist review and explain any required repairs so your vehicle can pass safely and confidently.',
      link: '/services/safety-inspection',
      icon: ClipboardCheck,
    },
    {
      name: 'Brake Repair',
      description:
        'From worn pads to rotor and caliper issues, we diagnose brake problems quickly and repair them correctly the first time. Our team checks your full braking system to restore safe stopping performance and peace of mind.',
      link: '/services/brake-repair',
      icon: AlertCircle,
    },
    {
      name: 'Tire Rotation & Balancing',
      description:
        'Routine tire rotation and balancing helps extend tire life, improve handling, and reduce uneven wear. We service all major tire types and help you protect your investment with maintenance that keeps your ride smooth.',
      link: '/services/tire-rotation',
      icon: RotateCcw,
    },
    {
      name: 'Engine Diagnostics',
      description:
        'When the check engine light comes on, our advanced diagnostics identify the root cause fast. We then walk you through repair options and complete the right fix to restore reliability and performance.',
      link: '/services/engine-diagnostics',
      icon: Zap,
    },
    {
      name: 'Battery Replacement',
      description:
        'A weak battery can leave you stranded without warning, especially during weather changes. We provide quick battery testing, replacement, and charging system checks for dependable starts every time.',
      link: '/services/battery-replacement',
      icon: Battery,
    },
    {
      name: 'AC Repair',
      description:
        'If your AC is blowing warm air or airflow feels weak, we inspect the full system and repair it correctly. Our AC service includes refrigerant checks, leak diagnostics, and component repairs to keep you comfortable.',
      link: '/services/ac-repair',
      icon: Wind,
    },
    {
      name: 'Transmission Service',
      description:
        'Transmission maintenance and diagnostics are critical to long-term drivability and shifting performance. We handle fluid service, troubleshooting, and repairs with clear recommendations based on your vehicle’s needs.',
      link: '/services/transmission',
      icon: Cog,
    },
  ]

  return (
    <main>
      <section className="bg-[#1a2b4a] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h1 className="text-4xl font-bold md:text-5xl">Auto Repair Services in Alexandria, VA</h1>
          <p className="mx-auto mt-4 max-w-3xl text-lg text-slate-100">
            From routine maintenance to complex repairs, Duke Street Coastal Auto Repair handles it all.
            Serving Alexandria, VA drivers at 2838 Duke Street.
          </p>
          <a
            href="tel:7037515242"
            className="mt-7 inline-flex rounded-md bg-[#c0392b] px-6 py-3 font-semibold text-white transition hover:opacity-90"
          >
            Call (703) 751-5242
          </a>
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-4">
          <div className="space-y-5">
            {services.map((service) => (
              <article
                key={service.name}
                className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex gap-4">
                    <service.icon className="mt-1 text-[#c0392b]" size={28} />
                    <div>
                      <h2 className="text-2xl font-bold text-[#1a2b4a]">{service.name}</h2>
                      <p className="mt-2 max-w-4xl text-[#1a1a1a]">{service.description}</p>
                    </div>
                  </div>
                  <div className="sm:pl-6">
                    <Link
                      href={service.link}
                      className="inline-flex rounded-md border border-[#c0392b] px-4 py-2 font-semibold text-[#c0392b] transition hover:bg-[#c0392b] hover:text-white"
                    >
                      Learn More
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-100 py-14">
        <div className="mx-auto max-w-5xl px-4 text-center">
          <h2 className="text-3xl font-bold text-[#1a2b4a]">Not sure what your car needs?</h2>
          <p className="mt-3 text-lg text-[#1a1a1a]">
            Call us at (703) 751-5242 and describe the problem — our technicians will point you in the right
            direction. No appointment necessary for most services.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <a
              href="tel:7037515242"
              className="rounded-md bg-[#c0392b] px-6 py-3 font-semibold text-white transition hover:opacity-90"
            >
              Call Now
            </a>
            <Link
              href="/contact"
              className="rounded-md border border-[#1a2b4a] px-6 py-3 font-semibold text-[#1a2b4a] transition hover:bg-[#1a2b4a] hover:text-white"
            >
              Schedule Service
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
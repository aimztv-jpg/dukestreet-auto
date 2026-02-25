import Link from 'next/link'
import Image from 'next/image'
import { CheckCircle, AlertCircle } from 'lucide-react'

export const metadata = {
  title: 'Brake Repair in Alexandria, VA | Duke Street Coastal Auto Repair',
  description:
    'Expert brake repair in Alexandria, VA. Pads, rotors, calipers & full brake system service. Same-day service available. Call (703) 751-5242.',
}

const brakeServices = [
  'Brake Pad Replacement',
  'Rotor Resurfacing & Replacement',
  'Brake Caliper Service',
  'Brake Line Inspection & Repair',
  'Brake Fluid Flush',
  'ABS System Diagnosis',
  'Emergency Brake Adjustment',
  'Full Brake System Inspection',
]

const warningSigns = [
  'Squealing or grinding noise when braking',
  'Brake pedal feels soft or spongy',
  'Vehicle pulls to one side when braking',
  'Brake warning light is on',
  'Vibration or shuddering when stopping',
  'Longer stopping distances than usual',
]

export default function BrakeRepairPage() {
  return (
    <main>
      <div className="mx-auto max-w-7xl px-4 py-4 text-sm text-gray-600">
        <Link href="/" className="hover:text-[#1a2b4a]">
          Home
        </Link>{' '}
        &gt;{' '}
        <Link href="/services" className="hover:text-[#1a2b4a]">
          Services
        </Link>{' '}
        &gt; <span className="text-[#1a2b4a]">Brake Repair</span>
      </div>

      <section className="bg-[#1a2b4a] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h1 className="text-4xl font-bold md:text-5xl">Brake Repair in Alexandria, VA</h1>
          <p className="mt-4 text-lg text-slate-100">
            Fast, reliable brake service at 2838 Duke Street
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
          <Image
            src="/images/services/3.jpg"
            alt="Brake Repair"
            width={800}
            height={400}
            className="mx-auto w-full max-w-4xl rounded-lg border border-gray-200 object-cover"
          />

          <div className="mx-auto mt-8 max-w-4xl space-y-6 text-lg leading-relaxed text-[#1a1a1a]">
            <p>
              Your brakes are the most important safety system on your vehicle. At Duke Street Coastal Auto Repair in Alexandria, VA, our technicians diagnose and repair all brake system issues quickly and at a fair price.
            </p>
            <p>
              Whether you are hearing squealing or grinding, feeling a soft pedal, or your brake warning light is on, bring your vehicle to 2838 Duke Street in Alexandria and we will get to the bottom of it. We service all makes and models including cars, trucks, and SUVs.
            </p>
            <p>
              We use quality parts and stand behind our brake work with a warranty on parts and labor. Most brake jobs in Alexandria are completed same day so you are not left without your vehicle.
            </p>
          </div>

          <div className="mx-auto mt-12 max-w-5xl">
            <h2 className="text-3xl font-bold text-[#1a2b4a]">Brake Services We Offer</h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {brakeServices.map((service) => (
                <div
                  key={service}
                  className="flex items-center gap-3 rounded-md border border-gray-200 bg-white p-4"
                >
                  <CheckCircle className="text-[#c0392b]" size={20} />
                  <span className="text-[#1a1a1a]">{service}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mx-auto mt-10 max-w-5xl rounded-lg bg-red-50 p-6">
            <h3 className="text-2xl font-bold text-[#1a2b4a]">Signs Your Brakes Need Attention</h3>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {warningSigns.map((sign) => (
                <div key={sign} className="flex items-center gap-3">
                  <AlertCircle className="text-[#c0392b]" size={20} />
                  <span className="text-[#1a1a1a]">{sign}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mx-auto mt-10 max-w-5xl rounded-lg bg-gray-100 p-6 text-[#1a1a1a]">
            <p>
              <span className="font-semibold">Location:</span> 2838 Duke Street, Alexandria, VA 22314
            </p>
            <p className="mt-2">
              <span className="font-semibold">Phone:</span>{' '}
              <a href="tel:7037515242" className="text-[#1a2b4a] hover:text-[#c0392b]">
                (703) 751-5242
              </a>
            </p>
            <p className="mt-2">
              <span className="font-semibold">Hours:</span> Mon–Fri 8AM–5PM | Sat 8AM–3PM
            </p>
            <p className="mt-2 font-semibold">Walk-ins welcome</p>
          </div>
        </div>
      </section>

      <section className="bg-[#c0392b] py-12 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h2 className="text-3xl font-bold">Don&apos;t Wait on Brake Issues</h2>
          <p className="mx-auto mt-3 max-w-3xl text-lg text-red-50">
            Brake problems get worse — and more expensive — the longer you wait. Call (703) 751-5242 or stop by 2838 Duke Street in Alexandria today.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <a
              href="tel:7037515242"
              className="rounded-md bg-white px-6 py-3 font-semibold text-[#c0392b] transition hover:opacity-90"
            >
              Call (703) 751-5242
            </a>
            <Link
              href="/contact"
              className="rounded-md border border-white px-6 py-3 font-semibold text-white transition hover:bg-white hover:text-[#c0392b]"
            >
              Schedule Service
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}

import Link from 'next/link'
import Image from 'next/image'
import { CheckCircle } from 'lucide-react'

export const metadata = {
  title: 'Virginia State Safety Inspection in Alexandria, VA | Duke Street Coastal',
  description:
    'Virginia state safety inspections in Alexandria, VA. Certified inspection station at 2838 Duke Street. Walk-ins welcome. Call (703) 751-5242.',
}

const inspectionPoints = [
  'Brakes & Brake Lines',
  'Tires & Tread Depth',
  'Headlights & Taillights',
  'Turn Signals & Hazards',
  'Windshield & Wipers',
  'Horn',
  'Steering & Suspension',
  'Seat Belts',
  'Mirrors',
  'Exhaust System',
]

export default function SafetyInspectionPage() {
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
        &gt; <span className="text-[#1a2b4a]">Virginia Safety Inspection</span>
      </div>

      <section className="bg-[#1a2b4a] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h1 className="text-4xl font-bold md:text-5xl">
            Virginia State Safety Inspection in Alexandria, VA
          </h1>
          <p className="mt-4 text-lg text-slate-100">
            Certified inspection station serving Alexandria, VA drivers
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
            alt="Safety Inspection"
            width={800}
            height={400}
            className="mx-auto w-full max-w-4xl rounded-lg border border-gray-200 object-cover"
          />

          <div className="mx-auto mt-8 max-w-4xl space-y-6 text-lg leading-relaxed text-[#1a1a1a]">
            <p>
              Duke Street Coastal Auto Repair is a certified Virginia state safety inspection station located at 2838 Duke Street in Alexandria, VA. Whether your registration is coming up or you just bought a used vehicle, our certified inspectors will get you through quickly and honestly.
            </p>
            <p>
              Virginia law requires all registered vehicles to pass an annual safety inspection. Our Alexandria inspection station checks all required components including brakes, tires, lights, steering, suspension, wipers, and more. If your vehicle fails, we will give you a clear explanation of what needs to be repaired and a fair estimate — no pressure.
            </p>
            <p>
              Most safety inspections in Alexandria take 30 to 45 minutes. Walk-ins are welcome and appointments are available for those who prefer a scheduled time. We serve drivers throughout Alexandria, VA and the surrounding Northern Virginia area.
            </p>
          </div>

          <div className="mx-auto mt-12 max-w-5xl">
            <h2 className="text-3xl font-bold text-[#1a2b4a]">
              What We Check During Your Virginia Safety Inspection
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {inspectionPoints.map((point) => (
                <div
                  key={point}
                  className="flex items-center gap-3 rounded-md border border-gray-200 bg-white p-4"
                >
                  <CheckCircle className="text-[#c0392b]" size={20} />
                  <span className="text-[#1a1a1a]">{point}</span>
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
          <h2 className="text-3xl font-bold">Schedule Your Safety Inspection Today</h2>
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

import Link from 'next/link'
import Image from 'next/image'
import { CheckCircle, AlertCircle } from 'lucide-react'

export const metadata = {
  title: 'Transmission Service in Alexandria, VA | Duke Street Coastal',
  description:
    'Transmission fluid service, diagnostics and repair in Alexandria, VA. Automatic and manual transmissions. Call (703) 751-5242.',
}

const services = [
  'Transmission Fluid Change',
  'Transmission Flush',
  'Transmission Diagnosis',
  'Automatic Transmission Repair',
  'Manual Transmission Repair',
  'Transmission Filter Service',
  'Torque Converter Service',
  'Transmission Leak Repair',
]

const warningSigns = [
  'Slipping or hesitating between gears',
  'Rough or jerky shifting',
  'Transmission warning light on',
  'Burning smell from underneath the vehicle',
  'Leaking red fluid under the vehicle',
  'Loud clunking when shifting gears',
]

export default function TransmissionServicePage() {
  return (
    <main>
      <div className="mx-auto max-w-7xl px-4 py-4 text-sm text-gray-600">
        <Link href="/" className="hover:text-[#1a2b4a]">Home</Link>{' '}
        &gt; <Link href="/services" className="hover:text-[#1a2b4a]">Services</Link>{' '}
        &gt; <span className="text-[#1a2b4a]">Transmission Service</span>
      </div>

      <section className="bg-[#1a2b4a] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h1 className="text-4xl font-bold md:text-5xl">Transmission Service in Alexandria, VA</h1>
          <p className="mt-4 text-lg text-slate-100">Fast, reliable transmission service at 2838 Duke Street</p>
          <a href="tel:7037515242" className="mt-7 inline-flex rounded-md bg-[#c0392b] px-6 py-3 font-semibold text-white transition hover:opacity-90">Call (703) 751-5242</a>
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-4">
          <Image
            src="/images/services/3.jpg"
            alt="Transmission Service"
            width={800}
            height={400}
            className="mx-auto w-full max-w-4xl rounded-lg border border-gray-200 object-cover"
          />

          <div className="mx-auto mt-8 max-w-4xl space-y-6 text-lg leading-relaxed text-[#1a1a1a]">
            <p>
              Your transmission is one of the most complex and expensive components in your vehicle. Regular service and early diagnosis of problems can save you thousands of dollars in repairs. Duke Street Coastal Auto Repair in Alexandria, VA provides transmission fluid service, diagnostics, and repairs for both automatic and manual transmissions.
            </p>
            <p>
              If your vehicle is slipping between gears, hesitating during shifts, leaking fluid, or showing a transmission warning light, bring it to 2838 Duke Street in Alexandria as soon as possible. Our technicians will diagnose the problem and give you an honest assessment of your options.
            </p>
            <p>
              We service all transmission types on all makes and models at our Alexandria location. Regular transmission fluid changes are one of the best investments you can make in your vehicle&apos;s long-term health.
            </p>
          </div>

          <div className="mx-auto mt-12 max-w-5xl">
            <h2 className="text-3xl font-bold text-[#1a2b4a]">Transmission Services We Offer</h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {services.map((service) => (
                <div key={service} className="flex items-center gap-3 rounded-md border border-gray-200 bg-white p-4">
                  <CheckCircle className="text-[#c0392b]" size={20} />
                  <span className="text-[#1a1a1a]">{service}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mx-auto mt-10 max-w-5xl rounded-lg bg-red-50 p-6">
            <h3 className="text-2xl font-bold text-[#1a2b4a]">Transmission Warning Signs</h3>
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
            <p><span className="font-semibold">Location:</span> 2838 Duke Street, Alexandria, VA 22314</p>
            <p className="mt-2"><span className="font-semibold">Phone:</span> <a href="tel:7037515242" className="text-[#1a2b4a] hover:text-[#c0392b]">(703) 751-5242</a></p>
            <p className="mt-2"><span className="font-semibold">Hours:</span> Mon–Fri 8AM–5PM | Sat 8AM–3PM</p>
            <p className="mt-2 font-semibold">Walk-ins welcome</p>
          </div>
        </div>
      </section>

      <section className="bg-[#c0392b] py-12 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h2 className="text-3xl font-bold">Don&apos;t Wait on Transmission Issues</h2>
          <p className="mx-auto mt-3 max-w-3xl text-lg text-red-50">
            Transmission problems get worse and more expensive over time. Call (703) 751-5242 or stop by 2838 Duke Street in Alexandria today.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <a href="tel:7037515242" className="rounded-md bg-white px-6 py-3 font-semibold text-[#c0392b] transition hover:opacity-90">Call (703) 751-5242</a>
            <Link href="/contact" className="rounded-md border border-white px-6 py-3 font-semibold text-white transition hover:bg-white hover:text-[#c0392b]">Schedule Service</Link>
          </div>
        </div>
      </section>
    </main>
  )
}

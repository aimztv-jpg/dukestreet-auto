import Link from 'next/link'
import Image from 'next/image'
import { CheckCircle } from 'lucide-react'

export const metadata = {
  title: 'Battery Replacement in Alexandria, VA | Duke Street Coastal Auto Repair',
  description:
    'Fast battery testing and replacement in Alexandria, VA. All makes and models. Walk-ins welcome at 2838 Duke Street. Call (703) 751-5242.',
}

const services = [
  'Battery Testing',
  'Battery Replacement',
  'Charging System Inspection',
  'Alternator Testing',
  'Starter Testing',
  'Battery Terminal Cleaning',
  'Battery Cable Replacement',
]

export default function BatteryReplacementPage() {
  return (
    <main>
      <div className="mx-auto max-w-7xl px-4 py-4 text-sm text-gray-600">
        <Link href="/" className="hover:text-[#1a2b4a]">Home</Link>{' '}
        &gt; <Link href="/services" className="hover:text-[#1a2b4a]">Services</Link>{' '}
        &gt; <span className="text-[#1a2b4a]">Battery Replacement</span>
      </div>

      <section className="bg-[#1a2b4a] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h1 className="text-4xl font-bold md:text-5xl">Battery Replacement in Alexandria, VA</h1>
          <p className="mt-4 text-lg text-slate-100">Fast, reliable battery service at 2838 Duke Street</p>
          <a href="tel:7037515242" className="mt-7 inline-flex rounded-md bg-[#c0392b] px-6 py-3 font-semibold text-white transition hover:opacity-90">Call (703) 751-5242</a>
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-4">
          <Image
            src="/images/services/3.jpg"
            alt="Battery Replacement"
            width={800}
            height={400}
            className="mx-auto w-full max-w-4xl rounded-lg border border-gray-200 object-cover"
          />

          <div className="mx-auto mt-8 max-w-4xl space-y-6 text-lg leading-relaxed text-[#1a1a1a]">
            <p>
              A dead battery can leave you stranded without warning. At Duke Street Coastal Auto Repair in Alexandria, VA we offer fast battery testing and replacement for all makes and models — no appointment necessary.
            </p>
            <p>
              If your car is slow to start, your lights are dim, or you have already jumped the battery once, it is time to get your battery tested. Our Alexandria technicians test your battery and charging system and give you an honest assessment of whether you need a replacement or if something else is causing the drain.
            </p>
            <p>
              We carry quality replacement batteries for all vehicles and most replacements at our 2838 Duke Street location in Alexandria are completed in under 30 minutes.
            </p>
          </div>

          <div className="mx-auto mt-12 max-w-5xl">
            <h2 className="text-3xl font-bold text-[#1a2b4a]">Battery Services We Offer</h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {services.map((service) => (
                <div key={service} className="flex items-center gap-3 rounded-md border border-gray-200 bg-white p-4">
                  <CheckCircle className="text-[#c0392b]" size={20} />
                  <span className="text-[#1a1a1a]">{service}</span>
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
          <h2 className="text-3xl font-bold">Don&apos;t Wait on Battery Problems</h2>
          <p className="mx-auto mt-3 max-w-3xl text-lg text-red-50">
            Battery issues can leave you stranded without warning. Call (703) 751-5242 or stop by 2838 Duke Street in Alexandria today.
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

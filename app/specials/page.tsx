import Link from 'next/link'

export const metadata = {
  title: 'Service Specials & Coupons | Duke Street Coastal Auto Repair Alexandria VA',
  description:
    'Current service specials at Duke Street Coastal Auto Repair in Alexandria, VA. Save on brake service, inspections, AC repair and more. Call (703) 751-5242.',
}

const specials = [
  {
    offer: '$20 Off Brake Service',
    description:
      'Save $20 on any brake pad replacement, rotor service, or full brake job. Includes free brake system inspection.',
  },
  {
    offer: 'Virginia Safety Inspection',
    description:
      'State-certified safety inspection for all Virginia registered vehicles. Walk-ins welcome, no appointment needed.',
  },
  {
    offer: '$15 Off AC Recharge',
    description:
      'Save $15 on an AC refrigerant recharge. Beat the Northern Virginia heat — get your AC checked today.',
  },
  {
    offer: 'Free Battery Test',
    description:
      'Complimentary battery and charging system test with any service. Know before you get stranded.',
  },
  {
    offer: 'Tire Rotation Special',
    description:
      'Tire rotation and pressure check. Protect your tires and improve your vehicle\'s handling.',
  },
  {
    offer: 'Free Alignment Check',
    description:
      'Complimentary alignment inspection with any qualifying service. Ask us for details.',
  },
]

export default function SpecialsPage() {
  return (
    <main>
      <section className="bg-[#1a2b4a] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h1 className="text-4xl font-bold md:text-5xl">Current Specials & Service Offers</h1>
          <p className="mx-auto mt-4 max-w-3xl text-lg text-slate-100">
            Duke Street Coastal Auto Repair in Alexandria, VA — helping you keep your vehicle in top shape at a fair price
          </p>
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {specials.map((special) => (
              <article
                key={special.offer}
                className="rounded-lg border-2 border-dashed border-[#c0392b] bg-white p-6 shadow-sm"
              >
                <h2 className="text-2xl font-bold text-[#1a2b4a]">{special.offer}</h2>
                <p className="mt-3 text-[#1a1a1a]">{special.description}</p>
                <a
                  href="tel:7037515242"
                  className="mt-6 inline-flex rounded-md bg-[#c0392b] px-4 py-2 font-semibold text-white transition hover:opacity-90"
                >
                  Call to Redeem
                </a>
                <p className="mt-4 text-xs text-gray-500">
                  At participating location. 2838 Duke Street, Alexandria, VA 22314
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white pb-2">
        <div className="mx-auto max-w-5xl px-4 text-center">
          <p className="text-sm text-gray-500">
            Offers valid at Duke Street Coastal Auto Repair, 2838 Duke Street, Alexandria, VA 22314. Cannot be combined with other offers. Call (703) 751-5242 for details.
          </p>
        </div>
      </section>

      <section className="bg-[#c0392b] py-12 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h2 className="text-3xl font-bold">Ready to Save on Your Next Service?</h2>
          <p className="mx-auto mt-3 max-w-3xl text-lg text-red-50">
            Call (703) 751-5242 or schedule online — mention the special when you call.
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

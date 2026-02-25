import Link from 'next/link'
import Image from 'next/image'
import { BadgeCheck, Wrench, Clock3, ShieldCheck } from 'lucide-react'

export const metadata = {
  title: 'About Us | Duke Street Coastal Auto Repair Alexandria, VA',
  description:
    'Learn about Duke Street Coastal Auto Repair in Alexandria, VA. Locally owned, expert technicians, honest service at 2838 Duke Street. Call (703) 751-5242.',
}

const commitmentItems = [
  {
    title: 'Honest Estimates',
    description:
      'We explain every repair in plain language and give you a fair price before work begins. No surprises on your final bill.',
    icon: BadgeCheck,
  },
  {
    title: 'Expert Technicians',
    description:
      'Our technicians are experienced on all makes and models. Your vehicle is in good hands.',
    icon: Wrench,
  },
  {
    title: 'Fast Turnaround',
    description:
      'We respect your time. Most repairs are completed same day so you are not without your vehicle.',
    icon: Clock3,
  },
  {
    title: 'Warranty on Work',
    description:
      'We stand behind every repair with a warranty on parts and labor. Your satisfaction is guaranteed.',
    icon: ShieldCheck,
  },
]

const teamMembers = [
  { title: 'Lead Technician | Alexandria, VA', image: '/images/team/4.jpg' },
  { title: 'Service Advisor | Alexandria, VA', image: '/images/team/8.jpg' },
  { title: 'Master Technician | Alexandria, VA', image: '/images/team/9.jpg' },
]

export default function AboutPage() {
  return (
    <main>
      <section className="bg-[#1a2b4a] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h1 className="text-4xl font-bold md:text-5xl">About Duke Street Coastal Auto Repair</h1>
          <p className="mx-auto mt-4 max-w-3xl text-lg text-slate-100">
            Your trusted neighborhood auto repair shop in Alexandria, VA
          </p>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 lg:grid-cols-2 lg:items-start">
          <div>
            <Image
              src="/images/hero/8.jpg"
              alt="Our shop"
              width={600}
              height={400}
              className="w-full rounded-lg border border-gray-200 object-cover"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-[#1a2b4a]">Serving Alexandria, VA Drivers</h2>
            <div className="mt-5 space-y-5 text-lg leading-relaxed text-[#1a1a1a]">
              <p>
                Duke Street Coastal Auto Repair is a locally owned and operated auto repair shop located at 2838 Duke Street in Alexandria, VA. We are committed to providing honest, high-quality auto repair and maintenance services to drivers throughout Alexandria and the surrounding Northern Virginia area.
              </p>
              <p>
                We believe auto repair should be straightforward. We tell you exactly what your vehicle needs, give you a fair price, and do the work right the first time. No upsells, no surprises, no runaround.
              </p>
              <p>
                Whether you need a Virginia state safety inspection, brake repair, AC service, or engine diagnostics, our experienced technicians are here to help. We service all makes and models and most services are completed same day.
              </p>
              <p>
                Conveniently located at our Coastal gas station on Duke Street, we make it easy to drop your car off, grab what you need from the convenience store, and get back on the road.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#1a2b4a] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-center text-3xl font-bold">Our Commitment to Alexandria Drivers</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {commitmentItems.map((item) => (
              <article key={item.title} className="rounded-lg border border-white/20 bg-white/5 p-6">
                <item.icon className="mb-3 text-[#c0392b]" size={28} />
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="mt-2 text-slate-100">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h2 className="text-3xl font-bold text-[#1a2b4a]">Meet Our Team</h2>
          <p className="mt-3 text-lg text-[#1a1a1a]">Experienced technicians serving Alexandria, VA</p>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {teamMembers.map((member) => (
              <article key={member.title} className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
                <Image
                  src={member.image}
                  alt="Technician"
                  width={300}
                  height={300}
                  className="mx-auto w-full rounded-md object-cover"
                />
                <p className="mt-4 font-semibold text-[#1a2b4a]">{member.title}</p>
              </article>
            ))}
          </div>

          <p className="mt-6 text-sm text-gray-500">Real team photos coming soon</p>
        </div>
      </section>

      <section className="bg-gray-50 py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold text-[#1a2b4a]">Visit Us in Alexandria, VA</h2>
            <div className="mt-5 space-y-3 text-[#1a1a1a]">
              <p>
                <span className="font-semibold">Address:</span> 2838 Duke Street, Alexandria, VA 22314
              </p>
              <p>
                <span className="font-semibold">Phone:</span>{' '}
                <a href="tel:7037515242" className="text-[#1a2b4a] hover:text-[#c0392b]">
                  (703) 751-5242
                </a>
              </p>
              <p>
                <span className="font-semibold">Email:</span> dukestreetcoastal@outlook.com
              </p>
              <p>
                <span className="font-semibold">Hours:</span> Mon–Fri 8AM–5PM | Sat 8AM–3PM | Sun Closed
              </p>
            </div>
          </div>

          <div>
            <iframe
              title="Google Maps for 2838 Duke Street Alexandria VA"
              src="https://maps.google.com/maps?q=2838%20Duke%20Street%20Alexandria%20VA%2022314&t=&z=14&ie=UTF8&iwloc=&output=embed"
              className="h-[320px] w-full rounded-lg border border-gray-200"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#c0392b] py-12 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h2 className="text-3xl font-bold">Come See Us on Duke Street</h2>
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

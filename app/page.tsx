import Link from 'next/link'
import Image from 'next/image'
import {
  Shield,
  Wrench,
  MapPin,
  Star,
  ClipboardCheck,
  AlertCircle,
  RotateCcw,
  Zap,
  Battery,
  Wind,
  Cog,
  ThumbsUp,
  Clock,
} from 'lucide-react'

export const metadata = {
  title: 'Duke Street Coastal Auto Repair | Alexandria, VA',
  description:
    'Trusted auto repair in Alexandria, VA. Virginia emissions & safety inspections, oil changes, brakes, AC repair & more. Call (703) 751-5242.',
}

export default function Home() {
  const services = [
    {
      name: 'Virginia Safety Inspection',
      description:
        'State-certified safety inspections for all Virginia registered vehicles.',
      link: '/services/safety-inspection',
      icon: ClipboardCheck,
    },
    {
      name: 'Brake Repair',
      description: 'Pads, rotors, calipers and full brake system diagnosis.',
      link: '/services/brake-repair',
      icon: AlertCircle,
    },
    {
      name: 'Tire Rotation & Balancing',
      description:
        'Extend tire life and improve handling with regular rotation and balancing.',
      link: '/services/tire-rotation',
      icon: RotateCcw,
    },
    {
      name: 'Engine Diagnostics',
      description: 'Check engine light on? We diagnose and repair all engine issues.',
      link: '/services/engine-diagnostics',
      icon: Zap,
    },
    {
      name: 'Battery Replacement',
      description:
        'Fast battery testing and replacement for all makes and models.',
      link: '/services/battery-replacement',
      icon: Battery,
    },
    {
      name: 'AC Repair',
      description:
        'AC not cooling? Full refrigerant recharge and AC system repair.',
      link: '/services/ac-repair',
      icon: Wind,
    },
    {
      name: 'Transmission Service',
      description: 'Transmission fluid service, diagnostics, and repair.',
      link: '/services/transmission',
      icon: Cog,
    },
  ]

  const reviews = [
    {
      text: 'Great service, honest pricing. Brought my Honda in for a safety inspection and was in and out in under an hour. Will definitely be back.',
      author: 'James R., Alexandria VA',
    },
    {
      text: 'These guys are the real deal. Fixed my brakes same day and the price was very fair. Highly recommend to anyone in Alexandria.',
      author: 'Maria T., Alexandria VA',
    },
    {
      text: 'Best auto shop on Duke Street. Fast, friendly, and they actually explain what they are doing. 5 stars all day.',
      author: 'Kevin S., Alexandria VA',
    },
  ]

  return (
    <main>
      <section className="relative text-white">
        <Image
          src="/images/hero/8.jpg"
          alt="Auto repair shop in Alexandria VA"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-[#1a2b4a]/75" />
        <div className="relative mx-auto max-w-7xl px-4 py-12 lg:py-16">
          <div className="max-w-3xl">
            <h1 className="mb-4 text-4xl font-bold sm:text-5xl">
              Auto Repair & Service in Alexandria, VA
            </h1>
            <p className="mb-8 text-lg text-slate-100">
              Trusted by Alexandria drivers for inspections, brake repair, AC
              service, and more. Locally owned and operated on Duke Street
              since day one.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="tel:7037515242"
                className="rounded-md bg-[#c0392b] px-6 py-3 font-semibold text-white transition hover:opacity-90"
              >
                Call (703) 751-5242
              </a>
              <Link
                href="/contact"
                className="rounded-md border border-white px-6 py-3 font-semibold text-white transition hover:bg-white hover:text-[#1a2b4a]"
              >
                Schedule Service
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-100 py-6">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-1 gap-4 text-center sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-center gap-2">
              <Shield className="text-[#c0392b]" size={20} />
              <span className="font-semibold text-[#1a1a1a]">Virginia Certified Inspection Station</span>
            </div>
            <div className="flex items-center gap-2">
              <Wrench className="text-[#c0392b]" size={20} />
              <span className="font-semibold text-[#1a1a1a]">Expert Technicians</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="text-[#c0392b]" size={20} />
              <span className="font-semibold text-[#1a1a1a]">Locally Owned in Alexandria</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="text-[#c0392b]" size={20} />
              <span className="font-semibold text-[#1a1a1a]">5-Star Rated on Google</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-center text-4xl font-bold text-[#1a2b4a]">Our Services</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-lg text-gray-600">
            Everything your vehicle needs, right here on Duke Street
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Link
                key={index}
                href={service.link}
                className="mt-8 block rounded-lg border border-gray-200 bg-white p-6 transition hover:shadow-md"
              >
                <service.icon className="mb-4 text-[#c0392b]" size={28} />
                <h3 className="mb-2 text-xl font-bold text-[#1a2b4a]">{service.name}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
              </Link>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-flex rounded-md bg-[#1a2b4a] px-6 py-3 font-semibold text-white transition hover:opacity-90"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#1a2b4a] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-center text-4xl font-bold">Why Alexandria Drivers Choose Us</h2>
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <ThumbsUp className="mb-3 text-[#c0392b]" size={28} />
              <h3 className="mb-2 text-xl font-semibold">Honest Estimates</h3>
              <p className="text-slate-200">
                No surprises, no upsells. We tell you exactly what your car
                needs.
              </p>
            </div>
            <div>
              <MapPin className="mb-3 text-[#c0392b]" size={28} />
              <h3 className="mb-2 text-xl font-semibold">Conveniently Located</h3>
              <p className="text-slate-200">
                Right on Duke Street in Alexandria — easy in, easy out.
              </p>
            </div>
            <div>
              <Clock className="mb-3 text-[#c0392b]" size={28} />
              <h3 className="mb-2 text-xl font-semibold">Fast Turnaround</h3>
              <p className="text-slate-200">
                Most services completed same day. We respect your time.
              </p>
            </div>
            <div>
              <Shield className="mb-3 text-[#c0392b]" size={28} />
              <h3 className="mb-2 text-xl font-semibold">Warranty on Parts & Labor</h3>
              <p className="text-slate-200">
                We stand behind every repair we make.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-center text-4xl font-bold text-[#1a2b4a]">What Our Customers Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <div key={index} className="mt-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-xl text-yellow-500">★</span>
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">&ldquo;{review.text}&rdquo;</p>
                <p className="font-semibold text-[#1a2b4a]">— {review.author}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/reviews"
              className="inline-flex rounded-md border border-[#1a2b4a] px-6 py-3 font-semibold text-[#1a2b4a] transition hover:bg-[#1a2b4a] hover:text-white"
            >
              See All Reviews
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-gray-100 py-5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-3 px-4 text-center sm:flex-row sm:text-left">
          <Image
            src="/images/logo/logo.jpeg"
            alt="Coastal station logo"
            width={80}
            height={40}
            className="rounded bg-white p-1 object-contain"
          />
          <div>
            <p className="text-sm text-gray-700">
              Also at our Duke Street location — Coastal fuel with up to 6¢ cash discount per gallon, Coastal
              convenience store, no-surcharge ATM, air & vacuum, and lottery.
            </p>
            <Link href="/gas-station" className="mt-1 inline-block text-sm font-medium text-[#1a2b4a] hover:text-[#c0392b]">
              Learn more about our station →
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#c0392b] py-12 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h2 className="text-3xl font-bold">Ready to Schedule Your Service?</h2>
          <p className="mx-auto mt-3 max-w-3xl text-lg text-red-50">
            Call us at (703) 751-5242 or use our online form — we&apos;ll
            confirm within 2 hours during business hours.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <a
              href="tel:7037515242"
              className="rounded-md bg-white px-6 py-3 font-semibold text-[#c0392b] transition hover:opacity-90"
            >
              Call Now
            </a>
            <Link
              href="/contact"
              className="rounded-md border border-white px-6 py-3 font-semibold text-white transition hover:bg-white hover:text-[#c0392b]"
            >
              Schedule Online
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
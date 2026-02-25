import Link from 'next/link'
import Image from 'next/image'
import {
  DollarSign,
  ShoppingBag,
  CreditCard,
  Ticket,
  Wind,
  MapPin,
  Shield,
  AlertCircle,
  Snowflake,
  Activity,
  Battery,
  Cog,
} from 'lucide-react'

export const metadata = {
  title: 'Coasal Gas Station & Convenience Store in Alexandria, VA | Duke Street Coastal',
  description:
    'Coastal gas station in Alexandria, VA at 2838 Duke Street. Up to 6 cents off per gallon with cash. No-surcharge ATM, convenience store, lottery, air & vacuum, and restrooms.',
}

const amenities = [
  {
    icon: DollarSign,
    title: 'Cash Discount — Save Up to 6¢/Gallon',
    description:
      'Pay cash and save up to 6 cents per gallon on regular, plus, and premium Coastal fuel. Available at the pump and inside — one of the best gas deals in Alexandria, VA.',
  },
  {
    icon: ShoppingBag,
    title: 'Coastal Convenience Store',
    description:
      'Our Coastal convenience store is stocked with snacks, cold drinks, coffee, and everyday essentials. Quick, easy, and right here at 2838 Duke Street in Alexandria.',
  },
  {
    icon: CreditCard,
    title: 'No-Surcharge ATM',
    description:
      'Need cash? Our in-store ATM charges no surcharge fees. Get cash conveniently while you fuel up or shop — no extra charges, no hassle.',
  },
  {
    icon: Ticket,
    title: 'Virginia Lottery',
    description:
      'Pick up your Virginia Lottery tickets at the Coastal convenience store. Scratch-offs and draw game tickets available inside.',
  },
  {
    icon: Wind,
    title: 'Air & Vacuum Station',
    description:
      'Keep your tires properly inflated and your car interior clean with our on-site air and vacuum station available at 2838 Duke Street.',
  },
  {
    icon: MapPin,
    title: 'Clean Restrooms',
    description:
      'Clean, accessible restrooms available inside the Coastal convenience store for our customers.',
  },
]

export default function GasStationPage() {
  return (
    <main>
      <section className="bg-[#1a2b4a] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h1 className="text-4xl font-bold md:text-5xl">Coastal Gas Station & Convenience Store in Alexandria, VA</h1>
          <p className="mx-auto mt-4 max-w-3xl text-lg text-slate-100">
            More than just fuel — your one-stop stop at 2838 Duke Street in Alexandria, VA
          </p>
          <p className="mt-4 text-base font-semibold text-slate-100">
            2838 Duke Street, Alexandria, VA 22314 |{' '}
            <a href="tel:7037515242" className="underline decoration-white/60 underline-offset-2">
              (703) 751-5242
            </a>
          </p>
        </div>
      </section>

      <section className="bg-[#c0392b] py-8 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 md:flex-row">
          <div>
            <h2 className="text-3xl font-bold">Save Up to 6¢ Per Gallon When You Pay Cash</h2>
            <p className="mt-3 max-w-3xl text-red-50">
              Pay with cash at the pump or inside and save up to 6 cents per gallon on every fill-up. Every gallon
              adds up — stop by 2838 Duke Street in Alexandria and start saving today.
            </p>
          </div>
          <Image
            src="/images/logo/logo.jpeg"
            alt="Coastal logo"
            width={120}
            height={60}
            className="rounded bg-white p-1 object-contain"
          />
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-center text-3xl font-bold text-[#1a2b4a]">
            Everything You Need at Our Alexandria Coastal Gas Station
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {amenities.map((item) => (
              <article key={item.title} className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
                <item.icon className="mb-4 text-[#c0392b]" size={28} />
                <h3 className="text-xl font-bold text-[#1a2b4a]">{item.title}</h3>
                <p className="mt-2 text-[#1a1a1a]">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 lg:grid-cols-2 lg:items-start">
          <div>
            <h2 className="text-3xl font-bold text-[#1a2b4a]">Quality Coastal Fuel in Alexandria, VA</h2>
            <div className="mt-5 space-y-5 text-lg leading-relaxed text-[#1a1a1a]">
              <p>
                Duke Street Coastal is a Coastal-branded fuel station serving Alexandria, VA drivers at 2838 Duke Street. We carry regular, plus, and premium Coastal gasoline to keep your vehicle running at its best.
              </p>
              <p>
                Coastal&apos;s fuel is formulated with nitrogen-enriched cleaning agents that help protect your engine and keep it running cleaner over time. Combined with our cash discount of up to 6 cents per gallon, Duke Street Coastal offers some of the best value on fuel in Alexandria, VA.
              </p>
              <p>
                Conveniently located on Duke Street with easy in and out access, we make fueling up fast and affordable for Alexandria drivers every day of the week.
              </p>
            </div>
          </div>
          <div>
            <Image
              src="/images/hero/7.jpg"
              alt="Coastal fuel station"
              width={600}
              height={400}
              className="w-full rounded-lg border border-gray-200 object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#1a2b4a] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h2 className="text-3xl font-bold">While You&apos;re Here — Get Your Car Serviced Too</h2>
          <div className="mx-auto mt-4 max-w-4xl space-y-4 text-lg text-slate-100">
            <p>
              Duke Street Coastal Auto Repair is located right on the same property as our Coastal station. Drop your car off for a Virginia safety inspection, oil change, brake repair, or any other service — then grab a coffee from the Coastal convenience store while you wait.
            </p>
            <p>
              Our auto repair shop serves all makes and models and most services are completed same day. It is the most convenient auto repair experience in Alexandria, VA — fuel up and get your car taken care of in one stop.
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/services"
              className="rounded-md border border-white px-6 py-3 font-semibold text-white transition hover:bg-white hover:text-[#1a2b4a]"
            >
              View Auto Repair Services
            </Link>
            <Link
              href="/contact"
              className="rounded-md bg-[#c0392b] px-6 py-3 font-semibold text-white transition hover:opacity-90"
            >
              Schedule a Service
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 text-sm text-white sm:grid-cols-3 lg:grid-cols-6">
            <div className="inline-flex items-center justify-center gap-2"><Shield size={16} /> Safety Inspection</div>
            <div className="inline-flex items-center justify-center gap-2"><AlertCircle size={16} /> Brake Repair</div>
            <div className="inline-flex items-center justify-center gap-2"><Snowflake size={16} /> AC Repair</div>
            <div className="inline-flex items-center justify-center gap-2"><Activity size={16} /> Engine Diagnostics</div>
            <div className="inline-flex items-center justify-center gap-2"><Battery size={16} /> Battery Replacement</div>
            <div className="inline-flex items-center justify-center gap-2"><Cog size={16} /> Transmission</div>
          </div>
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold text-[#1a2b4a]">Find Us in Alexandria, VA</h2>
            <div className="mt-5 space-y-3 text-[#1a1a1a]">
              <p>
                <span className="font-semibold">Address:</span>{' '}
                <a
                  href="https://maps.google.com/?q=2838+Duke+Street+Alexandria+VA+22314"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1a2b4a] hover:text-[#c0392b]"
                >
                  2838 Duke Street, Alexandria, VA 22314
                </a>
              </p>
              <p>
                <span className="font-semibold">Phone:</span>{' '}
                <a href="tel:7037515242" className="text-[#1a2b4a] hover:text-[#c0392b]">
                  (703) 751-5242
                </a>
              </p>
              <p><span className="font-semibold">Email:</span> dukestreetcoastal@outlook.com</p>
            </div>

            <h3 className="mt-8 text-2xl font-bold text-[#1a2b4a]">Station Hours</h3>
            <div className="mt-3 overflow-hidden rounded-md border border-gray-200">
              <table className="w-full text-sm">
                <tbody>
                  <tr className="border-b border-gray-200">
                    <td className="px-3 py-2 font-medium">Monday – Friday</td>
                    <td className="px-3 py-2">8:00 AM – 5:00 PM</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="px-3 py-2 font-medium">Saturday</td>
                    <td className="px-3 py-2">8:00 AM – 3:00 PM</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-medium">Sunday</td>
                    <td className="px-3 py-2">Closed</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="mt-4 text-sm text-gray-600">
              Fuel available during staffed hours. Pay at pump available at all times.
            </p>
          </div>

          <div>
            <iframe
              title="Google Maps for 2838 Duke Street Alexandria VA"
              src="https://maps.google.com/maps?q=2838%20Duke%20Street%20Alexandria%20VA%2022314&t=&z=14&ie=UTF8&iwloc=&output=embed"
              className="h-[340px] w-full rounded-lg border border-gray-200"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#c0392b] py-12 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h2 className="text-3xl font-bold">Stop By Duke Street Coastal Today</h2>
          <p className="mx-auto mt-3 max-w-4xl text-lg text-red-50">
            Coastal fuel with up to 6¢ cash discount, no-surcharge ATM, Coastal convenience store, and full-service auto repair — all at 2838 Duke Street in Alexandria, VA.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://maps.google.com/?q=2838+Duke+Street+Alexandria+VA+22314"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md bg-white px-6 py-3 font-semibold text-[#c0392b] transition hover:opacity-90"
            >
              Get Directions
            </a>
            <Link
              href="/contact"
              className="rounded-md border border-white px-6 py-3 font-semibold text-white transition hover:bg-white hover:text-[#c0392b]"
            >
              Schedule Auto Service
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}

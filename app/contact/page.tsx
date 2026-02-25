import { Shield, Wrench, MapPin, Star } from 'lucide-react'
import AppointmentForm from './AppointmentForm'

export const metadata = {
  title: 'Contact & Hours | Duke Street Coastal Auto Repair Alexandria VA',
  description:
    'Contact Duke Street Coastal Auto Repair at 2838 Duke Street, Alexandria, VA 22314. Call (703) 751-5242 or schedule service online.',
}

export default function ContactPage() {
  return (
    <main>
      <section className="bg-[#1a2b4a] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h1 className="text-4xl font-bold md:text-5xl">Contact Duke Street Coastal Auto Repair</h1>
          <p className="mx-auto mt-4 max-w-3xl text-lg text-slate-100">
            2838 Duke Street, Alexandria, VA 22314 — (703) 751-5242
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
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 lg:grid-cols-2">
          <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-bold text-[#1a2b4a]">Visit Us</h2>
            <div className="mt-4 space-y-3 text-[#1a1a1a]">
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
              <p>
                <span className="font-semibold">Email:</span>{' '}
                <a href="mailto:dukestreetcoastal@outlook.com" className="text-[#1a2b4a] hover:text-[#c0392b]">
                  dukestreetcoastal@outlook.com
                </a>
              </p>
            </div>

            <h3 className="mt-8 text-xl font-bold text-[#1a2b4a]">Hours of Operation</h3>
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
              Walk-ins welcome during business hours. Most services available same day.
            </p>

            <h3 className="mt-8 text-xl font-bold text-[#1a2b4a]">Get Directions</h3>
            <iframe
              title="Google Maps for 2838 Duke Street, Alexandria, VA 22314"
              src="https://maps.google.com/maps?q=2838%20Duke%20Street%20Alexandria%20VA%2022314&t=&z=14&ie=UTF8&iwloc=&output=embed"
              className="mt-3 h-[300px] w-full rounded-md border border-gray-200"
              loading="lazy"
            />
          </div>

          <AppointmentForm />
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
    </main>
  )
}

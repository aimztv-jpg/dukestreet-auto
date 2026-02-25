import Link from 'next/link'
import { Star } from 'lucide-react'

export const metadata = {
  title: 'Customer Reviews | Duke Street Coastal Auto Repair Alexandria VA',
  description:
    'See what Alexandria drivers say about Duke Street Coastal Auto Repair. 5-star reviews for inspections, brake repair, AC service and more. Call (703) 751-5242.',
}

const reviews = [
  {
    text: 'Brought my car in for a Virginia safety inspection and was very impressed. Fast, professional, and fairly priced. Will definitely be coming back for all my car needs.',
    author: 'Michael B., Alexandria VA',
  },
  {
    text: 'Had my brakes done here and the experience was excellent from start to finish. They explained everything clearly and the price was very fair. Highly recommend to anyone in Alexandria.',
    author: 'Sandra K., Alexandria VA',
  },
  {
    text: 'AC stopped working in the middle of summer. Called Duke Street Coastal and they got me in the same day. Fixed quickly and at a great price. These guys are the best in Alexandria.',
    author: 'David L., Alexandria VA',
  },
  {
    text: 'Check engine light came on and I was worried about a big repair bill. These guys diagnosed it fast, explained exactly what was wrong, and fixed it for a fair price. Honest shop — rare to find.',
    author: 'Patricia M., Alexandria VA',
  },
  {
    text: 'Best auto shop on Duke Street. I have been bringing my cars here for years. Always honest, always fast, always fair. 5 stars without hesitation.',
    author: 'Robert T., Alexandria VA',
  },
  {
    text: 'Got my battery replaced here. They tested it first to confirm it actually needed replacing — they did not just take my money. That kind of honesty keeps me coming back.',
    author: 'Jennifer W., Alexandria VA',
  },
]

function Stars() {
  return (
    <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, index) => (
        <Star key={index} size={20} className="fill-yellow-500 text-yellow-500" />
      ))}
    </div>
  )
}

export default function ReviewsPage() {
  return (
    <main>
      <section className="bg-[#1a2b4a] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h1 className="text-4xl font-bold md:text-5xl">What Our Customers Say</h1>
          <p className="mx-auto mt-4 max-w-3xl text-lg text-slate-100">
            Real reviews from real Alexandria, VA drivers
          </p>
          <div className="mt-5 flex justify-center gap-1" aria-label="5 gold stars">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star key={index} size={34} className="fill-yellow-500 text-yellow-500" />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-100 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 text-center md:flex-row md:text-left">
          <div>
            <p className="text-3xl font-bold text-[#1a2b4a]">5.0 out of 5</p>
            <p className="mt-1 text-[#1a1a1a]">Based on Google Reviews</p>
            <div className="mt-2">
              <Stars />
            </div>
          </div>
          <a
            href="#"
            className="inline-flex rounded-md bg-[#c0392b] px-6 py-3 font-semibold text-white transition hover:opacity-90"
          >
            Leave Us a Review
          </a>
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review) => (
              <article key={review.author} className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
                <Stars />
                <p className="mt-4 leading-relaxed text-[#1a1a1a]">&ldquo;{review.text}&rdquo;</p>
                <div className="mt-4 flex items-center justify-between">
                  <p className="font-semibold text-[#1a2b4a]">— {review.author}</p>
                  <span
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-sm font-bold text-[#4285F4]"
                    aria-label="Google review"
                    title="Google"
                  >
                    G
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#1a2b4a] py-12 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h2 className="text-3xl font-bold">Happy With Our Service?</h2>
          <p className="mx-auto mt-3 max-w-3xl text-lg text-slate-100">
            Your review helps other Alexandria drivers find honest, reliable auto repair. It takes less than 2
            minutes and means the world to our small business.
          </p>
          <a
            href="#"
            className="mt-6 inline-flex rounded-md bg-[#c0392b] px-6 py-3 font-semibold text-white transition hover:opacity-90"
          >
            Leave a Google Review
          </a>
        </div>
      </section>

      <section className="bg-[#c0392b] py-12 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h2 className="text-3xl font-bold">Ready to Experience the Difference?</h2>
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

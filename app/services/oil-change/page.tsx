import type { Metadata } from 'next'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'Oil Change Service in Alexandria, VA | Duke Street Coastal',
  description: 'Fast, affordable oil changes in Alexandria, VA. Conventional & full synthetic. Walk-ins welcome.',
}

export default function OilChangePage() {
  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-8 text-navy">Oil Change Service in Alexandria, VA</h1>

      <Image
        src="/images/services/3.jpg"
        alt="Oil change service"
        width={800}
        height={400}
        className="mx-auto mb-8 w-full max-w-4xl rounded-lg border border-gray-200 object-cover"
      />

      <div className="max-w-4xl mx-auto text-lg leading-relaxed">
        <p className="mb-6">
          Maintaining your vehicle&apos;s engine health is crucial for safe and efficient driving. At Duke Street Coastal Auto Repair in Alexandria, VA, we specialize in professional oil change services that keep your car running smoothly. Regular oil changes are one of the most important maintenance tasks you can perform, and our team of certified technicians ensures every job is done right the first time.
        </p>

        <p className="mb-6">
          In Alexandria, VA, where daily commutes and varying road conditions can take a toll on your vehicle, proper lubrication is essential. Our oil change service includes draining the old oil, replacing the oil filter, and filling your engine with the appropriate type and amount of new oil. We offer both conventional and full synthetic options, allowing you to choose based on your driving habits, vehicle requirements, and budget.
        </p>

        <p className="mb-6">
          What sets Duke Street Coastal Auto Repair apart in Alexandria, VA, is our commitment to quality and customer satisfaction. We use only premium-grade oils and filters from trusted manufacturers like Mobil, Valvoline, and Pennzoil. Our technicians perform a multi-point inspection during each oil change, checking for potential issues such as leaks, worn belts, or low fluid levels that could affect your vehicle&apos;s performance.
        </p>

        <p className="mb-6">
          Convenience is key for busy Alexandria, VA residents. That&apos;s why we offer flexible scheduling, including same-day service for most vehicles. Walk-ins are welcome, and we strive to complete most oil changes within 30-45 minutes. While you wait, relax in our comfortable waiting area with complimentary coffee and Wi-Fi.
        </p>

        <p className="mb-6">
          The benefits of regular oil changes extend beyond engine protection. Clean oil reduces friction, improves fuel efficiency, and can help your vehicle achieve better gas mileage. In fact, studies show that proper maintenance can improve fuel economy by up to 4%. For Alexandria, VA drivers who want to save money at the pump and reduce their environmental impact, regular oil changes are a smart investment.
        </p>

        <p className="mb-6">
          At Duke Street Coastal Auto Repair, we understand that every vehicle is unique. Our team in Alexandria, VA, will recommend the right oil viscosity and type based on your car&apos;s make, model, and mileage. Whether you have a high-performance sports car, a family minivan, or a work truck, we have the expertise to service it properly.
        </p>

        <p className="mb-6">
          Don&apos;t wait for the &ldquo;check engine&rdquo; light to come on. Preventive maintenance like regular oil changes can prevent costly repairs down the road. Our transparent pricing means no hidden fees, and we provide a detailed receipt showing exactly what was done to your vehicle.
        </p>

        <p className="mb-6">
          Experience the Duke Street Coastal Auto Repair difference in Alexandria, VA. Contact us today to schedule your oil change and keep your vehicle running at its best. With our ASE-certified technicians and commitment to excellence, you can drive with confidence knowing your car is in good hands.
        </p>
      </div>

      <div className="mt-12 text-center">
        <h2 className="text-2xl font-bold mb-4 text-navy">Ready for an Oil Change?</h2>
        <p className="text-lg mb-6">Call us at <span className="font-bold text-red">[PHONE NUMBER]</span> or schedule online today!</p>
        <button className="bg-red text-white px-6 py-3 rounded-lg hover:bg-red-700 text-lg font-semibold">
          Schedule Service
        </button>
      </div>
    </main>
  )
}
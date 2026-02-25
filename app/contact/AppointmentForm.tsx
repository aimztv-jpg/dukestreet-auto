'use client'

import { useState } from 'react'

type FormState = {
  fullName: string
  phone: string
  email: string
  vehicleYear: string
  vehicleMake: string
  vehicleModel: string
  serviceNeeded: string
  preferredDate: string
  preferredTime: string
  notes: string
}

const initialState: FormState = {
  fullName: '',
  phone: '',
  email: '',
  vehicleYear: '',
  vehicleMake: '',
  vehicleModel: '',
  serviceNeeded: '',
  preferredDate: '',
  preferredTime: '',
  notes: '',
}

export default function AppointmentForm() {
  const [formData, setFormData] = useState<FormState>(initialState)
  const [submitted, setSubmitted] = useState(false)

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
    setFormData(initialState)
  }

  return (
    <section className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-bold text-[#1a2b4a]">Schedule a Service</h2>
      <p className="mt-2 text-[#1a1a1a]">
        Fill out the form and we will confirm your appointment within 2 hours during business hours.
      </p>

      {submitted && (
        <p className="mt-4 rounded-md bg-green-50 p-3 text-green-700">
          Thank you! We will contact you within 2 hours to confirm your appointment.
        </p>
      )}

      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="fullName" className="mb-1 block text-sm font-medium text-[#1a1a1a]">
            Full Name
          </label>
          <input id="fullName" name="fullName" type="text" required value={formData.fullName} onChange={handleChange} className="w-full rounded-md border border-gray-300 px-3 py-2" />
        </div>

        <div>
          <label htmlFor="phone" className="mb-1 block text-sm font-medium text-[#1a1a1a]">
            Phone Number
          </label>
          <input id="phone" name="phone" type="tel" required value={formData.phone} onChange={handleChange} className="w-full rounded-md border border-gray-300 px-3 py-2" />
        </div>

        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium text-[#1a1a1a]">
            Email Address
          </label>
          <input id="email" name="email" type="email" required value={formData.email} onChange={handleChange} className="w-full rounded-md border border-gray-300 px-3 py-2" />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="vehicleYear" className="mb-1 block text-sm font-medium text-[#1a1a1a]">
              Vehicle Year
            </label>
            <input id="vehicleYear" name="vehicleYear" type="number" required value={formData.vehicleYear} onChange={handleChange} className="w-full rounded-md border border-gray-300 px-3 py-2" />
          </div>
          <div>
            <label htmlFor="vehicleMake" className="mb-1 block text-sm font-medium text-[#1a1a1a]">
              Vehicle Make
            </label>
            <input id="vehicleMake" name="vehicleMake" type="text" required value={formData.vehicleMake} onChange={handleChange} className="w-full rounded-md border border-gray-300 px-3 py-2" />
          </div>
          <div>
            <label htmlFor="vehicleModel" className="mb-1 block text-sm font-medium text-[#1a1a1a]">
              Vehicle Model
            </label>
            <input id="vehicleModel" name="vehicleModel" type="text" required value={formData.vehicleModel} onChange={handleChange} className="w-full rounded-md border border-gray-300 px-3 py-2" />
          </div>
        </div>

        <div>
          <label htmlFor="serviceNeeded" className="mb-1 block text-sm font-medium text-[#1a1a1a]">
            Service Needed
          </label>
          <select id="serviceNeeded" name="serviceNeeded" required value={formData.serviceNeeded} onChange={handleChange} className="w-full rounded-md border border-gray-300 px-3 py-2">
            <option value="" disabled>Select a service</option>
            <option>Virginia Safety Inspection</option>
            <option>Brake Repair</option>
            <option>Tire Rotation & Balancing</option>
            <option>Engine Diagnostics</option>
            <option>Battery Replacement</option>
            <option>AC Repair</option>
            <option>Transmission Service</option>
            <option>Other (please describe below)</option>
          </select>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="preferredDate" className="mb-1 block text-sm font-medium text-[#1a1a1a]">
              Preferred Date
            </label>
            <input id="preferredDate" name="preferredDate" type="date" required value={formData.preferredDate} onChange={handleChange} className="w-full rounded-md border border-gray-300 px-3 py-2" />
          </div>
          <div>
            <label htmlFor="preferredTime" className="mb-1 block text-sm font-medium text-[#1a1a1a]">
              Preferred Time
            </label>
            <select id="preferredTime" name="preferredTime" required value={formData.preferredTime} onChange={handleChange} className="w-full rounded-md border border-gray-300 px-3 py-2">
              <option value="" disabled>Select a time</option>
              <option>Morning (8AM–11AM)</option>
              <option>Afternoon (11AM–2PM)</option>
              <option>Late Afternoon (2PM–5PM)</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="notes" className="mb-1 block text-sm font-medium text-[#1a1a1a]">
            Additional Notes (optional)
          </label>
          <textarea id="notes" name="notes" value={formData.notes} onChange={handleChange} rows={4} className="w-full rounded-md border border-gray-300 px-3 py-2" />
        </div>

        <button type="submit" className="w-full rounded-md bg-[#c0392b] px-5 py-3 font-semibold text-white transition hover:opacity-90">
          Request Appointment
        </button>

        <p className="text-sm text-gray-600">
          No account needed. We will call or email to confirm. For immediate assistance call{' '}
          <a href="tel:7037515242" className="font-semibold text-[#1a2b4a] hover:text-[#c0392b]">
            (703) 751-5242
          </a>
          .
        </p>
      </form>
    </section>
  )
}

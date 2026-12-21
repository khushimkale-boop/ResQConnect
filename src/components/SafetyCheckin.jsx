
import { useState } from 'react'
import { supabase } from '../supabaseClient'

function SafetyCheckin() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [formData, setFormData] = useState({
    name: '',
    location: '',
    status: '',
  })

  function handleChange(event) {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  async function handleSubmit(event) {
    event.preventDefault()

    setLoading(true)
    setSubmitted(false)
    setError('')

    const { error } = await supabase
      .from('safety_checkins')
      .insert([
        {
          name: formData.name,
          location: formData.location,
          status: formData.status,
        },
      ])

    setLoading(false)

    if (error) {
      setError(error.message)
      return
    }

    setSubmitted(true)

    setFormData({
      name: '',
      location: '',
      status: '',
    })
  }

  return (
    <section
      id="safety"
      className="max-w-3xl mx-auto p-8 my-12 bg-white rounded-xl shadow-lg"
    >
      <h2 className="text-3xl font-bold text-green-700 mb-3">
        Safety Check-in
      </h2>

      <p className="text-gray-600 mb-6">
        Let others know whether you are safe or need assistance.
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block font-medium mb-2">Your Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
            required
            className="w-full border rounded-lg p-3"
          />
        </div>

        <div>
          <label className="block font-medium mb-2">Your Location</label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="Enter your location"
            required
            className="w-full border rounded-lg p-3"
          />
        </div>

        <div>
          <label className="block font-medium mb-2">Your Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-3"
          >
            <option value="">Select your status</option>
            <option value="I am Safe">I am Safe</option>
            <option value="I Need Help">I Need Help</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-700 text-white font-bold p-3 rounded-lg hover:bg-green-800 disabled:opacity-50"
        >
          {loading ? 'Submitting...' : 'Submit Safety Check-in'}
        </button>

        {submitted && (
          <p className="text-green-700 font-semibold">
            Safety check-in successfully saved to the database!
          </p>
        )}

        {error && (
          <p className="text-red-700 font-semibold">
            Submission failed: {error}
          </p>
        )}
      </form>
    </section>
  )
}

export default SafetyCheckin

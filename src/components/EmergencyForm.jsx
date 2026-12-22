
import { useState } from 'react'
import { supabase } from '../supabaseClient'
import { analyzeEmergency } from '../services/aiService'

function EmergencyForm() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  
  const [aiAnalysis, setAiAnalysis] = useState(null)
  const [aiError, setAiError] = useState('')

  const [formData, setFormData] = useState({
  name: '',
  location: '',
  emergency_type: '',
  description: '',
  priority: '',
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
  setAiError('')
  setAiAnalysis(null)

  const { error } = await supabase
    .from('emergency_requests')
    .insert([
      {
        name: formData.name,
        location: formData.location,
        emergency_type: formData.emergency_type,
        description: formData.description,
        priority: formData.priority,
        status: 'pending',
      },
    ])

  if (error) {
    setError(error.message)
    setLoading(false)
    return
  }

  setSubmitted(true)

  try {
    const result = await analyzeEmergency(
      `${formData.emergency_type}: ${formData.description}`
    )

    setAiAnalysis(result)
  } catch (aiError) {
    setAiError(aiError.message || 'AI analysis failed')
  }

  setFormData({
  name: '',
  location: '',
  emergency_type: '',
  description: '',
  priority: '',
})

  setLoading(false)
}


  return (
    <section
      id="emergency"
      className="max-w-3xl mx-auto p-8 my-12 bg-white rounded-xl shadow-lg"
    >
      <h2 className="text-3xl font-bold text-red-700 mb-3">
        Emergency SOS Request
      </h2>

      <p className="text-gray-600 mb-6">
        Provide your details so your emergency request can be recorded.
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
            placeholder="Enter your current location"
            required
            className="w-full border rounded-lg p-3"
          />
        </div>

        <div>
          <label className="block font-medium mb-2">Emergency Type</label>
          <select
            name="emergency_type"
            value={formData.emergency_type}
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-3"
          >
            <option value="">Select emergency type</option>
            <option value="Medical Emergency">Medical Emergency</option>
            <option value="Fire">Fire</option>
            <option value="Flood">Flood</option>
            <option value="Accident">Accident</option>
            <option value="Other">Other</option>
          </select>
        </div>
                <div>
          <label className="block font-medium mb-2">
            Priority
          </label>

          <select
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-3"
          >
            <option value="">Select priority</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
            <option value="Critical">Critical</option>
          </select>
        </div>

        <div>
          <label className="block font-medium mb-2">
            Describe Your Emergency
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Explain what happened..."
            rows="4"
            required
            className="w-full border rounded-lg p-3"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-red-700 text-white font-bold p-3 rounded-lg hover:bg-red-800 disabled:opacity-50"
        >
          {loading ? 'Submitting...' : 'Submit Emergency Request'}
        </button>

        {submitted && (
          <p className="text-green-700 font-semibold">
            Emergency request successfully saved to the database!
          </p>
        )}

        {error && (
          <p className="text-red-700 font-semibold">
            Submission failed: {error}
          </p>
        )}
        {aiAnalysis && (
  <div className="mt-6 p-5 bg-blue-50 border border-blue-200 rounded-lg">
    <h3 className="text-xl font-bold text-blue-800 mb-3">
      AI Emergency Analysis
    </h3>

    <p><strong>Category:</strong> {aiAnalysis.category}</p>

    <p><strong>Urgency:</strong> {aiAnalysis.urgency}</p>

    <p><strong>Summary:</strong> {aiAnalysis.summary}</p>

    <p>
      <strong>Recommended Action:</strong>{' '}
      {aiAnalysis.recommended_action}
    </p>

    <p className="text-sm text-gray-600 mt-3">
      AI analysis is an aid only. It does not verify emergencies
      or contact emergency services.
    </p>
  </div>
)}

{aiError && (
  <p className="text-red-700 font-semibold mt-4">
    AI analysis failed: {aiError}
  </p>
)}

      </form>
    </section>
  )
}

export default EmergencyForm

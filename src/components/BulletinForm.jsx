
import { useState } from 'react'
import { supabase } from '../supabaseClient'

function BulletinForm() {
  const [title, setTitle] = useState('')
  const [message, setMessage] = useState('')
  const [location, setLocation] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()

    setLoading(true)
    setSuccess('')
    setError('')

    const { error } = await supabase
      .from('emergency_bulletins')
      .insert([
        {
          title,
          message,
          location,
        },
      ])

    if (error) {
      setError(error.message)
    } else {
      setSuccess('Emergency bulletin published successfully!')
      setTitle('')
      setMessage('')
      setLocation('')
    }

    setLoading(false)
  }

  return (
    <section className="max-w-3xl mx-auto p-6 my-10">
      <h2 className="text-3xl font-bold mb-6">
        Publish Emergency Bulletin
      </h2>

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-xl p-6 space-y-4"
      >
        <div>
          <label className="block font-semibold mb-2">
            Bulletin Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="w-full border rounded-lg p-3"
            placeholder="Example: Flood Warning"
          />
        </div>

        <div>
          <label className="block font-semibold mb-2">
            Message
          </label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            className="w-full border rounded-lg p-3"
            placeholder="Enter emergency information..."
            rows="4"
          />
        </div>

        <div>
          <label className="block font-semibold mb-2">
            Location
          </label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full border rounded-lg p-3"
            placeholder="Example: College Campus"
          />
        </div>

        {success && (
          <p className="text-green-600">{success}</p>
        )}

        {error && (
          <p className="text-red-600">Error: {error}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg"
        >
          {loading ? 'Publishing...' : 'Publish Bulletin'}
        </button>
      </form>
    </section>
  )
}

export default BulletinForm

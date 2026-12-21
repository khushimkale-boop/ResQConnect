import { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'

function BulletinList() {
  const [bulletins, setBulletins] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    async function fetchBulletins() {
      const { data, error } = await supabase
        .from('emergency_bulletins')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) {
        setError(error.message)
      } else {
        setBulletins(data)
      }
    }

    fetchBulletins()
  }, [])

  return (
    <section className="max-w-4xl mx-auto p-6 my-10">
      <h2 className="text-3xl font-bold mb-6">
        Emergency Bulletins
      </h2>

      {error && <p className="text-red-600">{error}</p>}

      {bulletins.length === 0 && !error && (
        <p>No emergency bulletins available.</p>
      )}

      <div className="space-y-4">
        {bulletins.map((bulletin) => (
          <div
            key={bulletin.id}
            className="border rounded-xl p-5 shadow-sm"
          >
            <h3 className="text-xl font-bold">
              {bulletin.title}
            </h3>

            <p className="mt-2">{bulletin.message}</p>

            <p className="text-sm text-gray-600 mt-2">
              Location: {bulletin.location || 'Not specified'}
            </p>

            <p className="text-xs text-gray-500 mt-2">
              {new Date(bulletin.created_at).toLocaleString()}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default BulletinList
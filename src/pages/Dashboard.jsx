
import { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'

function Dashboard() {
  const [emergencies, setEmergencies] = useState([])
  const [checkins, setCheckins] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function fetchData() {
      const [emergencyResult, checkinResult] = await Promise.all([
        supabase
          .from('emergency_requests')
          .select('*')
          .order('created_at', { ascending: false }),

        supabase
          .from('safety_checkins')
          .select('*')
          .order('created_at', { ascending: false }),
      ])

      if (emergencyResult.error) {
        setError(emergencyResult.error.message)
      } else if (checkinResult.error) {
        setError(checkinResult.error.message)
      } else {
        setEmergencies(emergencyResult.data || [])
        setCheckins(checkinResult.data || [])
      }

      setLoading(false)
    }

    fetchData()
  }, [])

  const pendingRequests = emergencies.filter(
    (item) => item.status?.toLowerCase() === 'pending'
  ).length

  const helpCheckins = checkins.filter(
    (item) => item.status?.toLowerCase().includes('help')
  ).length

  return (
    <section id="dashboard" className="max-w-6xl mx-auto p-8 my-12">
      <h2 className="text-3xl font-bold mb-6">
        Emergency Dashboard
      </h2>

      {loading && <p>Loading dashboard...</p>}

      {error && (
        <p className="text-red-600 mb-4">
          Error: {error}
        </p>
      )}

      {!loading && !error && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-blue-100 p-5 rounded-xl">
              <h3 className="font-semibold">Total Emergencies</h3>
              <p className="text-3xl font-bold">{emergencies.length}</p>
            </div>

            <div className="bg-yellow-100 p-5 rounded-xl">
              <h3 className="font-semibold">Pending Requests</h3>
              <p className="text-3xl font-bold">{pendingRequests}</p>
            </div>

            <div className="bg-red-100 p-5 rounded-xl">
              <h3 className="font-semibold">People Needing Help</h3>
              <p className="text-3xl font-bold">{helpCheckins}</p>
            </div>
          </div>

          <h3 className="text-2xl font-bold mb-4">
            Emergency Requests
          </h3>

          {emergencies.length === 0 ? (
            <p>No emergency requests found.</p>
          ) : (
            <div className="overflow-x-auto mb-10">
              <table className="w-full border-collapse border">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border p-3">Name</th>
                    <th className="border p-3">Location</th>
                    <th className="border p-3">Emergency</th>
                    <th className="border p-3">Priority</th>
                    <th className="border p-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {emergencies.map((item) => (
                    <tr key={item.id}>
                      <td className="border p-3">{item.name}</td>
                      <td className="border p-3">{item.location}</td>
                      <td className="border p-3">{item.emergency_type}</td>
                      <td className="border p-3">{item.priority}</td>
                      <td className="border p-3">{item.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <h3 className="text-2xl font-bold mb-4">
            Safety Check-ins
          </h3>

          {checkins.length === 0 ? (
            <p>No safety check-ins found.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border p-3">Name</th>
                    <th className="border p-3">Location</th>
                    <th className="border p-3">Safety Status</th>
                  </tr>
                </thead>
                <tbody>
                  {checkins.map((item) => (
                    <tr key={item.id}>
                      <td className="border p-3">{item.name}</td>
                      <td className="border p-3">{item.location}</td>
                      <td className="border p-3">{item.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </section>
  )
}

export default Dashboard

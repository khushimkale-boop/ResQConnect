
import { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'

function Dashboard() {
  const [emergencies, setEmergencies] = useState([])
  const [checkins, setCheckins] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function fetchData() {
      setLoading(true)
      setError('')

      const { data: emergencyData, error: emergencyError } =
        await supabase
          .from('emergency_requests')
          .select('*')
          .order('created_at', { ascending: false })

      const { data: checkinData, error: checkinError } =
        await supabase
          .from('safety_checkins')
          .select('*')
          .order('created_at', { ascending: false })

      if (emergencyError || checkinError) {
        setError(
          emergencyError?.message || checkinError?.message
        )
      } else {
        setEmergencies(emergencyData || [])
        setCheckins(checkinData || [])
      }

      setLoading(false)
    }

    fetchData()
  }, [])

  const pendingRequests = emergencies.filter(
    (item) => item.status?.toLowerCase() === 'pending'
  ).length

  const helpCheckins = checkins.filter(
    (item) => item.status?.toLowerCase() === 'need help'
  ).length

  async function updateStatus(id, newStatus) {
    const { error } = await supabase
      .from('emergency_requests')
      .update({ status: newStatus })
      .eq('id', id)

    if (error) {
      alert('Status update failed: ' + error.message)
      return
    }

    setEmergencies((previous) =>
      previous.map((item) =>
        item.id === id
          ? { ...item, status: newStatus }
          : item
      )
    )
  }

  return (
    <section
      id="dashboard"
      className="max-w-7xl mx-auto px-6 py-12"
    >
      <h2 className="text-3xl font-bold text-gray-800 mb-8">
        Emergency Dashboard
      </h2>

      {loading && (
        <p className="text-gray-600">Loading dashboard...</p>
      )}

      {error && (
        <p className="text-red-600 mb-4">
          Error: {error}
        </p>
      )}

      {!loading && !error && (
        <>
          {/* Dashboard Summary Cards */}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

            <div className="bg-red-100 p-6 rounded-xl shadow">
              <h3 className="text-lg font-semibold">
                Total Emergencies
              </h3>
              <p className="text-3xl font-bold text-red-600 mt-2">
                {emergencies.length}
              </p>
            </div>

            <div className="bg-yellow-100 p-6 rounded-xl shadow">
              <h3 className="text-lg font-semibold">
                Pending Requests
              </h3>
              <p className="text-3xl font-bold text-yellow-700 mt-2">
                {pendingRequests}
              </p>
            </div>

            <div className="bg-blue-100 p-6 rounded-xl shadow">
              <h3 className="text-lg font-semibold">
                People Needing Help
              </h3>
              <p className="text-3xl font-bold text-blue-700 mt-2">
                {helpCheckins}
              </p>
            </div>

          </div>

          {/* Emergency Requests Table */}

          <h3 className="text-2xl font-bold mb-4">
            Emergency Requests
          </h3>

          <div className="overflow-x-auto mb-12">
            <table className="w-full border-collapse border border-gray-300">
              <thead className="bg-red-100">
                <tr>
                  <th className="border p-3">Name</th>
                  <th className="border p-3">Location</th>
                  <th className="border p-3">Emergency Type</th>
                  <th className="border p-3">Priority</th>
                  <th className="border p-3">Status</th>
                </tr>
              </thead>

              <tbody>
                {emergencies.map((item) => (
                  <tr key={item.id}>
                    <td className="border p-3">{item.name}</td>

                    <td className="border p-3">
                      {item.location}
                    </td>

                    <td className="border p-3">
                      {item.emergency_type}
                    </td>

                    {/* Priority Colours */}

                    <td className="border p-3">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          item.priority?.toLowerCase() === 'critical'
                            ? 'bg-red-100 text-red-700'
                            : item.priority?.toLowerCase() === 'high'
                            ? 'bg-orange-100 text-orange-700'
                            : item.priority?.toLowerCase() === 'medium'
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-green-100 text-green-700'
                        }`}
                      >
                        {item.priority}
                      </span>
                    </td>

                    {/* Status Update Dropdown */}

                    <td className="border p-3">
                      <select
                        value={item.status}
                        onChange={(event) =>
                          updateStatus(item.id, event.target.value)
                        }
                        className={`border rounded-lg p-2 font-semibold ${
                          item.status?.toLowerCase() === 'pending'
                            ? 'bg-yellow-100 text-yellow-800'
                            : item.status?.toLowerCase() === 'in progress'
                            ? 'bg-blue-100 text-blue-800'
                            : item.status?.toLowerCase() === 'resolved'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        <option value="pending">Pending</option>
                        <option value="in progress">In Progress</option>
                        <option value="resolved">Resolved</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {emergencies.length === 0 && (
              <p className="text-gray-500 mt-3">
                No emergency requests available.
              </p>
            )}
          </div>

          {/* Safety Check-ins Table */}

          <h3 className="text-2xl font-bold mb-4">
            Safety Check-ins
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-300">
              <thead className="bg-blue-100">
                <tr>
                  <th className="border p-3">Name</th>
                  <th className="border p-3">Location</th>
                  <th className="border p-3">Status</th>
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

            {checkins.length === 0 && (
              <p className="text-gray-500 mt-3">
                No safety check-ins available.
              </p>
            )}
          </div>
        </>
      )}
    </section>
  )
}

export default Dashboard

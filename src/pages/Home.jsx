import EmergencyForm from '../components/EmergencyForm'
import SafetyCheckin from '../components/SafetyCheckin'
function Home() {
  return (
    <div id="home" className="min-h-screen bg-gray-50">

      {/* Hero Section */}
      <section className="bg-red-700 text-white px-8 py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          When Every Second Matters
        </h1>

        <p className="text-lg mb-8">
          Stay informed. Report emergencies. Help your community.
        </p>

        <a
  href="#emergency"
  className="inline-block bg-white text-red-700 font-bold px-8 py-4 rounded-lg hover:bg-gray-100"
>
  Request Emergency Help
</a>
      </section>

      {/* Features Section */}
      <section className="max-w-6xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-10">
          How ResQConnect Helps
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-bold text-red-600 mb-3">
              Emergency SOS
            </h3>
            <p className="text-gray-600">
              Send an emergency request and share important details.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-bold text-red-600 mb-3">
              Safety Check-in
            </h3>
            <p className="text-gray-600">
              Share whether you are safe or need assistance.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-bold text-red-600 mb-3">
              Emergency Updates
            </h3>
            <p className="text-gray-600">
              Read important announcements and emergency information.
            </p>
          </div>

        </div>
      </section>

      <EmergencyForm />
      <SafetyCheckin />
    </div>
  )
}

export default Home

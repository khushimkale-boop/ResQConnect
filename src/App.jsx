
import { useEffect, useState } from 'react'
import { supabase } from './supabaseClient'

import AdminLogin from './components/AdminLogin'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import BulletinForm from './components/BulletinForm'
import BulletinList from './components/BulletinList'
import Footer from './components/Footer'

function App() {
  const [session, setSession] = useState(null)
  const [checkingLogin, setCheckingLogin] = useState(true)

  useEffect(() => {
    async function checkSession() {
      const { data } = await supabase.auth.getSession()
      setSession(data.session)
      setCheckingLogin(false)
    }

    checkSession()

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session)
      }
    )

    return () => {
      listener.subscription.unsubscribe()
    }
  }, [])

  async function handleLogout() {
    await supabase.auth.signOut()
  }

  return (
    <>
      <Navbar />
      <Home />

      {checkingLogin ? (
        <p className="text-center p-8">Checking login...</p>
      ) : session ? (
        <>
          <div className="text-center p-4">
            <p className="mb-3">Admin is logged in.</p>
            <button
              onClick={handleLogout}
              className="bg-red-600 text-white px-5 py-2 rounded-lg"
            >
              Admin Logout
            </button>
          </div>

          <Dashboard />
          <BulletinForm />
          <BulletinList />
        </>
      ) : (
        <AdminLogin />
      )}

      <Footer />
    </>
  )
}

export default App


function Navbar() {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center sticky top-0 z-50">
      <h1 className="text-2xl font-bold text-red-600">
        ResQConnect
      </h1>

      <div className="flex gap-6 text-gray-700 font-medium">
        <button onClick={() => scrollToSection('home')}>Home</button>
        <button onClick={() => scrollToSection('dashboard')}>Dashboard</button>
        <button onClick={() => scrollToSection('safety')}>Safety Check-in</button>
        <button onClick={() => scrollToSection('about')}>About</button>
      </div>
    </nav>
  )
}

export default Navbar

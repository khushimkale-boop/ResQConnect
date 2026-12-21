
function Navbar() {
  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-red-600">
        ResQConnect
      </h1>

      <div className="flex gap-6 text-gray-700 font-medium">
        <a href="#home">Home</a>
        <a href="#dashboard">Dashboard</a>
        <a href="#safety">Safety Check-in</a>
        <a href="#about">About</a>
      </div>
    </nav>
  )
}

export default Navbar

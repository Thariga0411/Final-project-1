function Navbar() {
  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        {/* Logo */}
        <h1 className="text-2xl font-bold">
          SkillSwap
        </h1>

        {/* Navigation Links */}
        <ul className="hidden md:flex gap-8">
          <li className="cursor-pointer hover:text-gray-200">Home</li>
          <li className="cursor-pointer hover:text-gray-200">Explore</li>
          <li className="cursor-pointer hover:text-gray-200">About</li>
          <li className="cursor-pointer hover:text-gray-200">Contact</li>
        </ul>

        {/* Buttons */}
        <div className="space-x-4">
          <button className="px-4 py-2 rounded-lg hover:bg-blue-700">
            Login
          </button>

          <button className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100">
            Sign Up
          </button>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
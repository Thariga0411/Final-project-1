import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-600 text-white">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">

        {/* Logo */}
        <h1 className="text-2xl font-bold">SkillSwap</h1>

        {/* Navigation */}
        <ul className="hidden md:flex gap-8">
          <li>Home</li>
          <li>Explore</li>
          <li>About</li>
          <li>Contact</li>
          
        </ul>

        {/* Buttons */}
        <div className="space-x-4">
          <Link
            to="/login"
            className="px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100"
          >
            Sign Up
          </Link>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
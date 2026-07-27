import "./navbar.css";
import {
  FaSearch,
  FaBell,
  FaWallet,
  FaChevronDown,
} from "react-icons/fa";

function Navbar() {
  return (
    <nav className="navbar">

      {/* Logo */}

      <div className="logo">
        <img
          src="/logo.png"
          alt="SkillSwap Logo"
        />
        <h2>SkillSwap</h2>
      </div>

      {/* Search Bar */}

      <div className="search-box">
        <FaSearch className="search-icon" />
        <input
          type="text"
          placeholder="Search..."
        />
      </div>

      {/* Right Side */}

      <div className="navbar-right">

        <div className="icon-box">
          <FaBell />
        </div>

        <div className="icon-box">
          <FaWallet />
        </div>

        <div className="profile">

          <img
            src="/profile.jpg"
            alt="Profile"
          />

          <span>Riya</span>

          <FaChevronDown className="down-icon" />

        </div>

      </div>

    </nav>
  );
}

export default Navbar;
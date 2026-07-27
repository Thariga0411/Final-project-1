import "./sidebar.css";

import {
  FaHome,
  FaUser,
  FaRobot,
  FaComments,
  FaCalendarAlt,
  FaWallet,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

function Sidebar() {
  return (
    <aside className="sidebar">

      <button className="menu-btn active">
        <FaHome />
        <span>Dashboard</span>
      </button>

      <button className="menu-btn">
        <FaUser />
        <span>Profile</span>
      </button>

      <button className="menu-btn">
        <FaRobot />
        <span>AI Match</span>
      </button>

      <button className="menu-btn">
        <FaComments />
        <span>Community</span>
      </button>

      <button className="menu-btn">
        <FaCalendarAlt />
        <span>Events</span>
      </button>

      <button className="menu-btn">
        <FaWallet />
        <span>Wallet</span>
      </button>

      <button className="menu-btn">
        <FaCog />
        <span>Settings</span>
      </button>

      <button className="menu-btn logout">
        <FaSignOutAlt />
        <span>Logout</span>
      </button>

    </aside>
  );
}

export default Sidebar;
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="w-64 bg-blue-700 text-white min-h-screen p-6">

      <h1 className="text-3xl font-bold mb-10">
        SkillSwap
      </h1>

      <nav>
        <ul className="space-y-6">

          <li>
            <Link
              to="/dashboard"
              className="hover:text-gray-300"
            >
              Dashboard
            </Link>
          </li>

          <li>
            <Link
              to="/profile"
              className="hover:text-gray-300"
            >
              Profile
            </Link>
          </li>

          <li>
            <Link
              to="/skills"
              className="hover:text-gray-300"
            >
              My Skills
            </Link>
          </li>

          <li>
            <Link
              to="/requests"
              className="hover:text-gray-300"
            >
              Swap Requests
            </Link>
          </li>

          <li>
            <Link
              to="/messages"
              className="hover:text-gray-300"
            >
              Messages
            </Link>
          </li>

          <li>
            <Link
              to="/settings"
              className="hover:text-gray-300"
            >
              Settings
            </Link>
          </li>

        </ul>
      </nav>

    </div>
  );
}

export default Sidebar;
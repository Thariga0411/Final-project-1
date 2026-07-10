import Sidebar from "../../components/Sidebar";

function Dashboard() {
  return (
    <div className="min-h-screen flex bg-gray-100">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 p-8">

        {/* Welcome */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <h1 className="text-3xl font-bold">
            Welcome Back 👋
          </h1>

          <p className="text-gray-500 mt-2">
            Continue your learning journey with SkillSwap.
          </p>
        </div>

        {/* Top Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">

          {/* Profile Card */}
          <div className="bg-white rounded-xl shadow-md p-6">

            <div className="flex flex-col items-center">

              <img
                src="https://via.placeholder.com/120"
                alt="Profile"
                className="rounded-full w-28 h-28"
              />

              <h2 className="text-2xl font-bold mt-4">
                Thariga
              </h2>

              <p className="text-gray-500">
                AI & Data Science Student
              </p>

              <button className="mt-5 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700">
                Edit Profile
              </button>

            </div>

          </div>

          {/* Statistics */}
          <div className="lg:col-span-2 grid grid-cols-2 gap-6">

            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-gray-500">Skills Offered</h3>
              <p className="text-4xl font-bold text-blue-600 mt-3">
                5
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-gray-500">Learning</h3>
              <p className="text-4xl font-bold text-green-600 mt-3">
                3
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-gray-500">Swap Requests</h3>
              <p className="text-4xl font-bold text-purple-600 mt-3">
                8
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-gray-500">Completed Sessions</h3>
              <p className="text-4xl font-bold text-orange-500 mt-3">
                12
              </p>
            </div>

          </div>

        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Recommended Partners */}
          <div className="bg-white rounded-xl shadow-md p-6">

            <h2 className="text-2xl font-bold mb-5">
              Recommended Skill Partners
            </h2>

            <div className="space-y-4">

              <div className="border rounded-lg p-4">
                <h3 className="font-semibold">Alice</h3>
                <p className="text-gray-500">
                  Can teach React • Wants Python
                </p>
              </div>

              <div className="border rounded-lg p-4">
                <h3 className="font-semibold">Rahul</h3>
                <p className="text-gray-500">
                  Can teach UI Design • Wants Java
                </p>
              </div>

            </div>

          </div>

          {/* Notifications */}
          <div className="bg-white rounded-xl shadow-md p-6">

            <h2 className="text-2xl font-bold mb-5">
              Notifications
            </h2>

            <ul className="space-y-4">

              <li className="border-b pb-2">
                🎉 Alice accepted your request.
              </li>

              <li className="border-b pb-2">
                💬 Rahul sent you a message.
              </li>

              <li>
                📅 Complete your profile to get better matches.
              </li>

            </ul>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;
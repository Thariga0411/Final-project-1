import Navbar from "../components/navbar";
import Sidebar from "../components/sidebar";
import EventSection from "../components/eventsection";
import AIMatch from "../components/aimatch";

import "./dashboard.css";


function Dashboard() {
  return (
    <div className="dashboard">

      {/* Sidebar */}

      <Sidebar />

      {/* Main Content */}

      <div className="dashboard-main">

        <Navbar />

        <div className="dashboard-content">

          <EventSection />

          <AIMatch />

        </div>

      </div>

    </div>
  );
}

export default Dashboard;
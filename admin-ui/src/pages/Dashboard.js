import { useEffect, useState } from "react";
import { getToken } from "../utils/auth";
// import { useNavigate } from "react-router-dom";
// import QuickActions from "../components/QuickActions";
import LatestCourses from "../components/LatestCourses";
import LatestUsers from "../components/LatestUsers";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import RecentActivity from "../components/RecentActivity";
import SystemHealth from "../components/SystemHealth";
import RecentRegistrations from "./RecentRegistrations";
import PlatformSummary from "../components/PlatformSummary";
// import { getDashboardStats } from "../utils/api";

export default function Dashboard() {
  console.log("DASHBOARD LOADED");
  console.log("TOKEN:", getToken());
  // const navigate = useNavigate();
  const [stats, setStats] = useState({
    total_courses: 0,
    total_teachers: 0,
    total_students: 0,
    total_lectures: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch(
          "http://localhost:5000/api/v1/dashboard/stats",
          {
            headers: {
              Authorization: `Bearer ${getToken()}`,
            },
          },
        );

        const data = await res.json();

        setStats(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchStats();
  }, []);
  return (
    <div className="min-h-screen bg-white/10 flex">
      <Sidebar />

      {/* Main */}
      <main className="flex-1 ml-64 p-8 bg-slate-50 min-h-screen">
        <Topbar />

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          <div className="bg-white/10 border border-green-700 rounded p-6">
            <h3 className="text-green-700 font-bold">Courses</h3>
            <p className="text-4xl font-bold text-black mt-2">
              {stats.total_courses}
            </p>
          </div>

          <div className="bg-white/10 border border-green-700 rounded p-6">
            <h3 className="text-green-700 font-bold">Teachers</h3>
            <p className="text-4xl font-bold text-black mt-2">
              {stats.total_teachers}
            </p>
          </div>

          <div className="bg-white/10 border border-green-700 rounded p-6">
            <h3 className="text-green-700 font-bold">Students</h3>
            <p className="text-4xl font-bold text-black mt-2">
              {stats.total_students}
            </p>
          </div>

          <div className="bg-white/10 border border-green-700 rounded p-6">
            <h3 className="text-green-700 font-bold">Lectures</h3>
            <p className="text-4xl font-bold text-black mt-2">
              {stats.total_lectures}
            </p>
          </div>
        </div>
        <div className="grid lg:grid-cols-2 gap-6 mt-8">
          <RecentActivity />

          <SystemHealth />
        </div>
        {/* Recent Section */}
        <div className="mt-8 bg-white/10 border border-green-700 rounded p-6">
          <h2 className="text-xl font-semibold text-green-700 mb-4">
            Platform Overview
          </h2>

          <p className="text-slate-400">
            Manage users, courses and lectures from one place.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mt-8">
          {/* <QuickActions /> */}

          <LatestUsers />
          <LatestCourses />
        </div>
        <div className="grid lg:grid-cols-2 gap-6 mt-6">
          <RecentRegistrations />

          <PlatformSummary />
        </div>
      </main>
    </div>
  );
}

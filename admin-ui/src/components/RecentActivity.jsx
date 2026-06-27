import { useEffect, useState } from "react";
import { getToken } from "../utils/auth";

export default function RecentActivity() {

    // const activities = [
    //     {
    //         title: "New course published",
    //         description: "Quran Memorization",
    //         time: "1 hour ago"
    //     },
    //     {
    //         title: "Teacher account created",
    //         description: "Faculty Management",
    //         time: "Today"
    //     },
    //     {
    //         title: "Lecture uploaded",
    //         description: "Media Library",
    //         time: "15 mins ago"
    //     },
    //     {
    //         title: "Student registrations increased",
    //         description: "Community",
    //         time: "This Week"
    //     }
    // ];
const [activities, setActivities] = useState([]);
useEffect(() => {
  const fetchActivities = async () => {
    const res = await fetch(
      "http://localhost:5000/api/v1/dashboard/recent-activity",
      {
        headers: {
          Authorization: `Bearer ${getToken()}`
        }
      }
    );

    const data = await res.json();

    console.log(data);

    setActivities(data);
  };

  fetchActivities();
}, []);
    return (
       <div className="bg-white border border-slate-200 rounded shadow-sm p-6">
  <div className="flex justify-between items-center mb-6">
    <div>
      <h2 className="font-semibold text-slate-800">
        Recent Activity
      </h2>

      <p className="text-sm text-slate-400 mt-1">
        Latest platform updates
      </p>
    </div>

    <span className="text-xs text-slate-400">
      Last 24 Hours
    </span>
  </div>

  <div className="space-y-6">

    {activities.length === 0 ? (
      <p className="text-slate-400">
        No recent activity found.
      </p>
    ) : (
      activities.map((item, index) => (
        <div
          key={index}
          className="flex justify-between items-start border-b border-slate-100 pb-4"
        >
          <div>
            <h4 className="font-medium text-slate-700">
              {item.type === "course" && "📚 New Course"}
              {item.type === "lecture" && "🎥 New Lecture"}
              {item.type === "user" && "👤 New User"}
            </h4>

            <p className="text-sm text-slate-500 mt-1">
              {item.title || item.full_name}
            </p>
          </div>

          <span className="text-xs text-slate-400 whitespace-nowrap">
            {new Date(item.created_at).toLocaleString()}
          </span>
        </div>
      ))
    )}

  </div>
</div>
    );
}
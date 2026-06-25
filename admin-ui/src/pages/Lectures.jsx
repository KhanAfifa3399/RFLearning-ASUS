import Sidebar from "../components/Sidebar";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getToken } from "../utils/auth";

export default function Lectures() {
  const { id } = useParams();

  const [course, setCourse] = useState(null);
  const [weeks, setWeeks] = useState([]);
  const [lectures, setLectures] = useState([]);
  const [loading, setLoading] = useState(true);

  // =========================
  // FETCH DATA
  // =========================
  const fetchLectures = async () => {
    try {
      setLoading(true);

      const res = await fetch(
        `http://localhost:5000/api/v1/lectures/course/${id}`,
        {
          headers: {
            Authorization: `Bearer ${getToken()}`
          }
        }
      );

      const data = await res.json();
      console.log("API RESPONSE:", data);

      // EXPECTED STRUCTURE:
      // data.course
      // data.weeks
      // data.lectures (flat list)

      setCourse(data.course || null);
      setWeeks(data.weeks || []);
      setLectures(data.lectures || []);

    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLectures();
  }, [id]);

  // =========================
  // LOADING STATE
  // =========================
  if (loading) {
    return (
      <div className="flex">
        <Sidebar />
        <main className="ml-64 p-8">Loading...</main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-slate-50">
      <Sidebar />

      <main className="flex-1 ml-64 p-8 space-y-8">

        {/* =========================
            1. COURSE INFO SECTION
        ========================= */}
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-2xl font-bold mb-2">
            {course?.title || "Course Details"}
          </h2>

          <div className="text-sm text-slate-600 space-y-1">
            <p>Start Date: {course?.start_date || "Not set"}</p>
            <p>Duration: {course?.duration_months || 0} months</p>
          </div>
        </div>

        {/* =========================
            2. SCHEDULE BUILDER UI
        ========================= */}
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-xl font-semibold mb-4">
            Lecture Schedule
          </h2>

          {weeks.length === 0 ? (
            <p className="text-slate-500">
              No weeks generated yet
            </p>
          ) : (
            weeks.map((week) => (
              <div key={week.id} className="mb-6 border p-4 rounded">

                <h3 className="text-lg font-bold mb-3">
                  Week {week.week_no}
                </h3>

                {week.days?.length > 0 ? (
                  week.days.map((day) => (
                    <div key={day.id} className="ml-4 mb-3">

                      <h4 className="font-semibold text-slate-700">
                        {day.day_label || `Day ${day.id}`}
                      </h4>

                      {/* EMPTY SLOT (for future assignment UI) */}
                      <div className="border-dashed border p-3 rounded mt-2 text-sm text-slate-400">
                        Drop lectures here / Assign manually
                      </div>

                    </div>
                  ))
                ) : (
                  <p className="text-sm text-slate-500 ml-4">
                    No days added in this week
                  </p>
                )}

              </div>
            ))
          )}
        </div>

        {/* =========================
            3. LECTURES LIST (FLAT)
        ========================= */}
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-xl font-semibold mb-4">
            Uploaded Lectures
          </h2>

          {lectures.length === 0 ? (
            <p className="text-slate-500">
              No lectures uploaded
            </p>
          ) : (
            lectures.map((lec, index) => (
              <div
                key={lec.id}
                className="border p-4 rounded mb-3 flex justify-between"
              >
                <div>
                  <p className="font-medium">
                    {index + 1}. {lec.title}
                  </p>

                  <p className="text-sm text-slate-500">
                    {lec.description}
                  </p>

                  {lec.video_url && (
                    <a
                      href={lec.video_url}
                      target="_blank"
                      className="text-blue-600 text-sm"
                    >
                      Watch Video
                    </a>
                  )}
                </div>

                <span className="text-sm text-slate-400">
                  {lec.duration} min
                </span>
              </div>
            ))
          )}
        </div>

      </main>
    </div>
  );
}
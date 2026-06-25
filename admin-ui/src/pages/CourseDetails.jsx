import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import { getToken } from "../utils/auth";
import Sidebar from "../components/Sidebar";


export default function CourseDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const startDate = new Date(course?.start_date);
  const [lectures, setLectures] = useState([]);
    const [weeks, setWeeks] = useState([]);
const [loading, setLoading] = useState(true);

const weekStart = new Date(startDate);
weekStart.setDate(
  startDate.getDate() + (weeks - 1) * 7
);

const weekEnd = new Date(weekStart);
weekEnd.setDate(weekStart.getDate() + 6);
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
      console.log(res.data);
      console.log("WEEKS DATA:", data.weeks);
      setLectures(data.lectures || []);

    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  const fetchCourse = async () => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/v1/courses/${id}/details`,
        {
          headers: {
            Authorization: `Bearer ${getToken()}`
          }
        }
      );

      const data = await res.json();
      console.log(data);

      setCourse(data.course);
      setLectures(data.lectures);
    } catch (err) {
      console.error(err);
    }
  };
const generateWeeks = async () => {
  try {
    const res = await fetch(
      "http://localhost:5000/api/v1/course-schedule/generate-weeks",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getToken()}`
        },
        body: JSON.stringify({
          courseId: id
        })
      }
    );

    const data = await res.json();

    console.log(data);

    alert("Weeks generated!");

    fetchLectures(); // reload schedule
  } catch (err) {
    console.error(err);
  }
};
  useEffect(() => {
    fetchCourse();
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
  if (!course) {
    return <div className="p-10">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-white/10 flex">
      {/* Course Header */}
<Sidebar/>
<main className="flex-1 ml-64 p-8 bg-slate-50 min-h-screen">
    {/* Course Header */}
<div className="bg-white p-6 rounded shadow mb-6">
  <div className="grid md:grid-cols-2 gap-6">

    {/* LEFT SIDE - IMAGE */}
    <div className="w-full">
      <img
        src={course.thumbnail || "https://via.placeholder.com/600x400"}
        alt="course"
        className="w-full h-80 object-cover rounded-lg border"
      />
    </div>

    {/* RIGHT SIDE - DETAILS */}
    <div className="flex flex-col justify-center">

      <h1 className="text-3xl font-bold text-slate-800">
        {course.title}
      </h1>

      <p className="text-slate-600 mt-3 leading-relaxed">
        {course.description}
      </p>

      <div className="mt-5 flex flex-wrap gap-3">

        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
          {course.category}
        </span>

        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
          {course.level}
        </span>

        <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm">
          ₹ {course.price}
        </span>

      </div>

      {/* Optional Teacher */}
      <p className="mt-4 text-sm text-slate-500">
        Instructor: <span className="font-medium">{course.teacher_name || "Not assigned"}</span>
      </p>

    </div>
      <div className="text-sm text-slate-600 space-y-1">
            Course Start: {new Date(course.start_date).toLocaleDateString()}
            <p>Duration: {course?.duration_months || 0} months</p>
          </div>
  </div>
</div>

     
        {/* =========================
            2. SCHEDULE BUILDER UI
        ========================= */}
        <div className="bg-white p-6 rounded shadow">
          <button
  onClick={generateWeeks}
  className="bg-green-600 text-white px-4 py-2 rounded"
>
  Generate Weeks
</button>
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

                <h3 className="text-lg font-bold mb-3 flex justify-between">
  <span>Week {week.week_no}</span>

  <span className="text-sm font-normal text-slate-500">
    {week.start_date
      ? new Date(week.start_date).toLocaleDateString()
      : "N/A"}
    {" - "}
    {week.end_date
      ? new Date(week.end_date).toLocaleDateString()
      : "N/A"}
  </span>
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

      
      </main>
    </div>
  );
}
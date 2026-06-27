import { useEffect, useState } from "react";
import { getToken } from "../utils/auth";

export default function LatestCourses() {

  const [courses, setCourses] = useState([]);

  useEffect(() => {

    const fetchCourses = async () => {

      try {

        const res = await fetch(
          "http://localhost:5000/api/v1/dashboard/latest-courses",
          {
            headers: {
              Authorization: `Bearer ${getToken()}`
            }
          }
        );

        const data = await res.json();

        console.log(data);

        setCourses(data);

      } catch (err) {
        console.error(err);
      }

    };

    fetchCourses();

  }, []);

  return (

    <div className="bg-white border border-slate-200 rounded shadow-sm p-6">

      <div className="flex justify-between items-center mb-6">

        <div>

          <h2 className="font-semibold text-slate-800">
            Latest Courses
          </h2>

          <p className="text-sm text-slate-400 mt-1">
            Recently added learning content
          </p>

        </div>

      </div>

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead>

            <tr className="border-b border-slate-200">

              <th className="text-left py-3 text-sm font-medium text-slate-500">
                Course
              </th>

              <th className="text-left py-3 text-sm font-medium text-slate-500">
                Category
              </th>

              <th className="text-left py-3 text-sm font-medium text-slate-500">
                Teacher
              </th>

              <th className="text-left py-3 text-sm font-medium text-slate-500">
                Created
              </th>

            </tr>

          </thead>

          <tbody>

            {courses.length === 0 ? (

              <tr>
                <td
                  colSpan="4"
                  className="py-6 text-center text-slate-400"
                >
                  No courses found
                </td>
              </tr>

            ) : (

              courses.map((course) => (

                <tr
                  key={course.id}
                  className="border-b border-slate-100 hover:bg-slate-50"
                >

                  <td className="py-4">

                    <div>

                      <p className="font-medium text-slate-700">
                        {course.title}
                      </p>

                    </div>

                  </td>

                  <td className="text-slate-600">
                    {course.category || "-"}
                  </td>

                  <td className="text-slate-600">
                    {course.teacher || "Not Assigned"}
                  </td>

                  <td className="text-slate-600">
                    {new Date(course.created_at).toLocaleDateString()}
                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

    </div>

  );

}
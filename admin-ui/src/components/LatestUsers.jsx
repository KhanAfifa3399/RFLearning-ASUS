import { useEffect, useState } from "react";
import { getToken } from "../utils/auth";

export default function LatestUsers() {

  const [users, setUsers] = useState([]);

  useEffect(() => {

    const fetchUsers = async () => {

      try {

        const res = await fetch(
          "http://localhost:5000/api/v1/dashboard/latest-users",
          {
            headers: {
              Authorization: `Bearer ${getToken()}`
            }
          }
        );

        const data = await res.json();

        console.log(data);

        setUsers(data);

      } catch (err) {
        console.error(err);
      }

    };

    fetchUsers();

  }, []);

  const roleColor = (role) => {

    switch (role) {

      case "Admin":
        return "bg-red-50 text-red-700";

      case "Teacher":
        return "bg-blue-50 text-blue-700";

      case "Student":
        return "bg-green-50 text-green-700";

      default:
        return "bg-slate-100 text-slate-700";

    }

  };

  const statusColor = (status) => {

    switch (status) {

      case "active":
        return "bg-green-50 text-green-700";

      case "inactive":
        return "bg-yellow-50 text-yellow-700";

      case "suspended":
        return "bg-red-50 text-red-700";

      default:
        return "bg-slate-100 text-slate-700";

    }

  };

  return (

    <div className="bg-white border border-slate-200 rounded shadow-sm p-6">

      <div className="flex justify-between mb-6">

        <div>

          <h2 className="font-semibold text-slate-800">
            Latest Users
          </h2>

          <p className="text-sm text-slate-400 mt-1">
            Recently Enrolled Students
          </p>

        </div>

      </div>

      <table className="w-full">

        <thead>

          <tr className="border-b">

            <th className="text-left py-3 text-sm text-slate-500">
              Name
            </th>

            <th className="text-left py-3 text-sm text-slate-500">
              Role
            </th>

            <th className="text-left py-3 text-sm text-slate-500">
              Status
            </th>

            <th className="text-left py-3 text-sm text-slate-500">
              Joined
            </th>

          </tr>

        </thead>

        <tbody>

          {users.length === 0 ? (

            <tr>
              <td
                colSpan="4"
                className="text-center py-6 text-slate-400"
              >
                No users found
              </td>
            </tr>

          ) : (

            users.map((user) => (

              <tr
                key={user.id}
                className="border-b border-slate-100"
              >

                <td className="py-4 text-slate-700">
                  {user.full_name}
                </td>

                <td>

                  <span
                    className={`px-3 py-1 rounded text-sm ${roleColor(user.role)}`}
                  >
                    {user.role}
                  </span>

                </td>

                <td>

                  <span
                    className={`px-3 py-1 rounded text-sm ${statusColor(user.status)}`}
                  >
                    {user.status}
                  </span>

                </td>

                <td className="text-slate-500 text-sm">
                  {new Date(user.created_at).toLocaleDateString()}
                </td>

              </tr>

            ))

          )}

        </tbody>

      </table>

    </div>

  );

}
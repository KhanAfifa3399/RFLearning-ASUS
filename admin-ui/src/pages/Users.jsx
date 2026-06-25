import { useEffect, useState } from "react";
import { getToken } from "../utils/auth";
import Sidebar from "../components/Sidebar";
// import axios from "axios";

export default function Users() {
  // const filteredUsers = users.filter();
  const [selectedUser, setSelectedUser] = useState(null);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteUserId, setDeleteUserId] = useState(null);
  const [stats, setStats] = useState({
    total_users: 0,
    total_students: 0,
    total_teachers: 0,
    total_admins: 0,
    active_users: 0,
    inactive_users: 0,
  });

  const updateUser = async () => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/v1/admin/user/${editUser.id}`,
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${getToken()}`,
          },

          body: JSON.stringify(editUser),
        },
      );

      const data = await res.json();

      alert(data.message);

      setShowEditModal(false);

      fetchUsers();
    } catch (err) {
      console.error(err);
    }
  };

  const [showAddModal, setShowAddModal] = useState(false);

  const [newUser, setNewUser] = useState({
    full_name: "",
    email: "",
    password: "",
    role_id: 3,
    status: "active",
  });
  const createUser = async () => {
    try {
      const res = await fetch(
        "http://localhost:5000/api/v1/admin/create-user",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${getToken()}`,
          },

          body: JSON.stringify(newUser),
        },
      );

      const data = await res.json();

      if (!res.ok) {
        alert(data.message);
        return;
      }

      alert("User created successfully");

      setShowAddModal(false);

      setNewUser({
        full_name: "",
        email: "",
        password: "",
        role_id: 3,
        status: "active",
      });

      fetchUsers();
    } catch (err) {
      console.error(err);
    }
  };
  const deleteUser = async () => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/v1/admin/user/${deleteUserId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${getToken()}`,
          },
        },
      );

      const data = await res.json();

      alert(data.message);

      setShowDeleteModal(false);
      setDeleteUserId(null);

      fetchUsers();
    } catch (err) {
      console.error(err);
    }
  };
  const [editUser, setEditUser] = useState({
    full_name: "",
    email: "",
    role: "",
    status: "",
  });
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [searchTerm, setSearchTerm] = useState("");
  const fetchUsers = async () => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/v1/admin/users?page=${page}&limit=10&role=${selectedRole}&status=${selectedStatus}`,
        {
          headers: {
            Authorization: `Bearer ${getToken()}`,
          },
        },
      );

      const data = await res.json();
      console.log("API response:", data);
      console.log("users:", data.users);
console.log("API response:", data);
      setUsers(data.users || []);
      console.log(users);
      setTotalPages(data.totalPages || 1);
    } catch (err) {
      console.error(err);
    }
  };
  console.log(getToken());
  const fetchStats = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/v1/admin/user-stats", {
        headers: {
          Authorization: `Bearer ${getToken()}`,
        },
      });

      const data = await res.json();

      setStats(data);
    } catch (err) {
      console.error(err);
    }
  };
  const [selectedRole, setSelectedRole] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");
  useEffect(() => {
    fetchUsers();
  }, [page, selectedRole, selectedStatus]);

  useEffect(() => {
    fetchStats();
  }, []);

  const getRoleColor = (role) => {
    switch (role) {
      case "Student":
        return "bg-blue-50 text-blue-700";

      case "Teacher":
        return "bg-green-50 text-green-700";

      case "Admin":
        return "bg-purple-50 text-purple-700";

      default:
        return "bg-slate-50 text-slate-700";
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Active":
        return "bg-green-50 text-green-700";

      case "Inactive":
        return "bg-red-50 text-red-700";

      case "Pending":
        return "bg-yellow-50 text-yellow-700";

      default:
        return "bg-slate-50 text-slate-700";
    }
  };
  // const [searchTerm, setSearchTerm] = useState("");

  // console.log("users state =", users);
//  const filteredUsers = users.filter(user => {
//   const roleMatch =
//     selectedRole === "All" ||
//     (selectedRole === "Admin" && user.role_id === 1) ||
//     (selectedRole === "Teacher" && user.role_id === 2) ||
//     (selectedRole === "Student" && user.role_id === 3);

//   return roleMatch;
// });

  return (
    <div className="min-h-screen bg-white/10 flex">
      <Sidebar />
      <main className="flex-1 ml-64 p-8 bg-slate-50 min-h-screen">
        <div className=" mt-10 flex items-center justify-center mb-8 gap-40">
          <div className="flex gap-5 items-center">
            <h1 className="text-3xl font-bold text-slate-800">Users</h1>

            <p className="text-slate-500 mt-1">
              Manage students, teachers and administrators
            </p>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="bg-green-700 hover:bg-green-800 text-white px-4 py-3 rounded"
          >
            + Add User
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-3 gap-6 mb-8 m-5">
          <div className="bg-white border border-slate-200 rounded p-5 shadow-sm">
            <p className="text-sm text-slate-500">Total Users</p>

            <h2 className="text-3xl font-bold text-slate-800 mt-2">
              {stats.total_users}
            </h2>
          </div>

          <div className="bg-white border border-slate-200 rounded p-5 shadow-sm">
            <p className="text-sm text-slate-500">Students</p>

            <h2 className="text-3xl font-bold text-blue-700 mt-2">
              {stats.total_students}
            </h2>
          </div>

          <div className="bg-white border border-slate-200 rounded p-5 shadow-sm">
            <p className="text-sm text-slate-500">Teachers</p>

            <h2 className="text-3xl font-bold text-green-700 mt-2">
              {stats.total_teachers}
            </h2>
          </div>

          <div className="bg-white border border-slate-200 rounded p-5 shadow-sm">
            <p className="text-sm text-slate-500">Administrators</p>

            <h2 className="text-3xl font-bold text-purple-700 mt-2">
              {stats.total_admins}
            </h2>
          </div>

          <div className="bg-white border border-slate-200 rounded p-5 shadow-sm">
            <p className="text-sm text-slate-500">Active Users</p>

            <h2 className="text-3xl font-bold text-emerald-700 mt-2">
              {stats.active_users}
            </h2>
          </div>

          <div className="bg-white border border-slate-200 rounded p-5 shadow-sm">
            <p className="text-sm text-slate-500">Inactive Users</p>

            <h2 className="text-3xl font-bold text-red-700 mt-2">
              {stats.inactive_users}
            </h2>
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded shadow-sm p-5 mb-6">
          <div className="grid md:grid-cols-3 gap-4">
            <input
              type="text"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="border border-slate-300 rounded px-4 py-3 outline-none"
            />

            <select
              value={selectedRole}
              onChange={(e) => {
                setSelectedRole(e.target.value);
                setPage(1);
              }}
              className="border border-slate-300 rounded px-4 py-3 outline-none"
            >
              <option value="All">All</option>
              <option value="Student">Student</option>
              <option value="Teacher">Teacher</option>
              <option value="Admin">Admin</option>
            </select>

            <select
              value={selectedStatus}
              onChange={(e) => {
                setSelectedStatus(e.target.value);
                setPage(1);
              }}
              className="border border-slate-300 rounded px-4 py-3 outline-none"
            >
              <option value="All">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded shadow-sm overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-50 border-b">
              <tr>
                <th className="text-left px-6 py-4 text-sm font-medium text-slate-500">
                  Name
                </th>

                <th className="text-left px-6 py-4 text-sm font-medium text-slate-500">
                  Email
                </th>

                <th className="text-left px-6 py-4 text-sm font-medium text-slate-500">
                  Role
                </th>

                <th className="text-left px-6 py-4 text-sm font-medium text-slate-500">
                  Status
                </th>

                <th className="text-left px-6 py-4 text-sm font-medium text-slate-500">
                  Joined
                </th>

                <th className="text-left px-6 py-4 text-sm font-medium text-slate-500">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {users.length > 0 ? (
                users.map((user) => (
                  <tr
                    key={user.id}
                    className="border-b border-slate-100 hover:bg-slate-50"
                  >
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-medium text-slate-700">
                          {user.full_name}
                        </p>

                        <p className="text-xs text-slate-400 mt-1">
                          User ID #{user.id}
                        </p>
                      </div>
                    </td>

                    <td className="px-6 py-4 text-slate-600">{user.email}</td>

                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded text-sm ${getRoleColor(user.role)}`}
                      >
                        {user.role}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded text-sm ${getStatusColor(user.status)}`}
                      >
                        {user.status.charAt(0).toUpperCase() +
                          user.status.slice(1)}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-slate-500">{user.joined}</td>

                    <td className="px-2 py-4">
                      <div className="flex gap-6">
                        <button
                          onClick={() => {
                            setSelectedUser(user);
                            setShowViewModal(true);
                          }}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          View
                        </button>

                        <button
                          onClick={() => {
                            setEditUser(user);
                            setShowEditModal(true);
                          }}
                          className="text-green-600 hover:text-green-800"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => {
                            setDeleteUserId(user.id);
                            setShowDeleteModal(true);
                          }}
                          className="text-red-600 hover:text-red-800"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center py-8 text-slate-400">
                    No users found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          <div className="flex justify-end items-center gap-2 p-5">
            <button
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
              className="px-4 py-2 border rounded hover:bg-slate-100 disabled:opacity-50"
            >
              Previous
            </button>

            {[...Array(totalPages)].map((_, index) => (
              <button
                key={index}
                onClick={() => setPage(index + 1)}
                className={`w-10 h-10 rounded font-medium transition
      ${
        page === index + 1
          ? "bg-green-700 text-white"
          : "bg-white border hover:bg-slate-100"
      }`}
              >
                {index + 1}
              </button>
            ))}

            <button
              disabled={page === totalPages}
              onClick={() => setPage(page + 1)}
              className="px-4 py-2 border rounded hover:bg-slate-100 disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
        {showViewModal && selectedUser && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white rounded shadow-lg w-full max-w-lg">
              {/* Header */}
              <div className="border-b border-slate-200 px-6 py-4">
                <h2 className="text-xl font-semibold text-slate-800">
                  User Details
                </h2>

                <p className="text-sm text-slate-500 mt-1">
                  Complete user information
                </p>
              </div>

              {/* Body */}
              <div className="p-6 space-y-5">
                <div className="flex justify-between">
                  <span className="text-slate-500">Full Name</span>
                  <span className="font-medium text-slate-800">
                    {selectedUser.full_name}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-500">Email</span>
                  <span className="font-medium text-slate-800">
                    {selectedUser.email}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-500">Role</span>
                  <span className="font-medium text-slate-800">
                    {selectedUser.role}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-500">Status</span>
                  <span className="font-medium text-slate-800 capitalize">
                    {selectedUser.status}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-500">User ID</span>
                  <span className="font-medium text-slate-800">
                    #{selectedUser.id}
                  </span>
                </div>
              </div>

              {/* Footer */}
              <div className="border-t border-slate-200 px-6 py-4 flex justify-end">
                <button
                  onClick={() => setShowViewModal(false)}
                  className="bg-slate-800 text-white px-5 py-2 rounded"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {showEditModal && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-lg w-full max-w-md">
              {/* Header */}
              <div className="border-b border-slate-200 px-5 py-3">
                <h2 className="text-lg font-semibold text-slate-800">
                  Update User
                </h2>

                <p className="text-xs text-slate-500 mt-1">
                  Modify user information
                </p>
              </div>

              {/* Body */}
              <div className="p-5 space-y-4">
                <div>
                  <label className="text-sm text-slate-600">Full Name</label>

                  <input
                    value={editUser.full_name}
                    onChange={(e) =>
                      setEditUser({
                        ...editUser,
                        full_name: e.target.value,
                      })
                    }
                    className="w-full border border-slate-300 rounded px-3 py-2 mt-1"
                  />
                </div>

                <div>
                  <label className="text-sm text-slate-600">Email</label>

                  <input
                    value={editUser.email}
                    onChange={(e) =>
                      setEditUser({
                        ...editUser,
                        email: e.target.value,
                      })
                    }
                    className="w-full border border-slate-300 rounded px-3 py-2 mt-1"
                  />
                </div>

                <div>
                  <label className="text-sm text-slate-600">Role</label>

                  <select
                    value={editUser.role}
                    onChange={(e) =>
                      setEditUser({
                        ...editUser,
                        role: e.target.value,
                      })
                    }
                    className="w-full border border-slate-300 rounded px-3 py-2 mt-1"
                  >
                    <option>Student</option>
                    <option>Teacher</option>
                    <option>Admin</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm text-slate-600">Status</label>

                  <select
                    value={editUser.status}
                    onChange={(e) =>
                      setEditUser({
                        ...editUser,
                        status: e.target.value,
                      })
                    }
                    className="w-full border border-slate-300 rounded px-3 py-2 mt-1"
                  >
                    <option>active</option>
                    <option>inactive</option>
                  </select>
                </div>
              </div>

              {/* Footer */}
              <div className="border-t border-slate-200 px-5 py-3 flex justify-end gap-2">
                <button
                  onClick={() => setShowEditModal(false)}
                  className="border border-slate-300 px-4 py-2 rounded"
                >
                  Cancel
                </button>

                <button
                  onClick={updateUser}
                  className="bg-green-700 text-white px-5 py-2 rounded"
                >
                  Update User
                </button>
              </div>
            </div>
          </div>
        )}
        {showDeleteModal && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white rounded shadow-lg w-full max-w-md">
              {/* Header */}
              <div className="border-b border-slate-200 px-6 py-4">
                <h2 className="text-xl font-semibold text-slate-800">
                  Delete User
                </h2>
              </div>

              {/* Body */}
              <div className="p-6">
                <p className="text-slate-600">
                  Are you sure you want to remove this user?
                </p>

                <p className="text-sm text-slate-400 mt-2">
                  This action cannot be undone.
                </p>
              </div>

              {/* Footer */}
              <div className="border-t border-slate-200 px-6 py-4 flex justify-end gap-3">
                <button
                  onClick={() => {
                    setShowDeleteModal(false);
                    setDeleteUserId(null);
                  }}
                  className="border border-slate-300 px-5 py-2 rounded"
                >
                  Cancel
                </button>

                <button
                  onClick={deleteUser}
                  className="bg-red-600 text-white px-5 py-2 rounded"
                >
                  Delete User
                </button>
              </div>
            </div>
          </div>
        )}
        {showAddModal && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white rounded shadow-lg w-full max-w-xl">
              {/* Header */}

              <div className="border-b border-slate-200 px-6 py-4">
                <h2 className="text-xl font-semibold text-slate-800">
                  Create User
                </h2>

                <p className="text-sm text-slate-500 mt-1">
                  Add a new student, teacher or administrator
                </p>
              </div>

              {/* Body */}

              <div className="p-6 space-y-5">
                <div>
                  <label className="text-sm text-slate-600">Full Name</label>

                  <input
                    value={newUser.full_name}
                    onChange={(e) =>
                      setNewUser({
                        ...newUser,
                        full_name: e.target.value,
                      })
                    }
                    className="w-full border border-slate-300 rounded px-4 py-3 mt-2"
                  />
                </div>

                <div>
                  <label className="text-sm text-slate-600">Email</label>

                  <input
                    type="email"
                    value={newUser.email}
                    onChange={(e) =>
                      setNewUser({
                        ...newUser,
                        email: e.target.value,
                      })
                    }
                    className="w-full border border-slate-300 rounded px-4 py-3 mt-2"
                  />
                </div>

                <div>
                  <label className="text-sm text-slate-600">Password</label>

                  <input
                    type="password"
                    value={newUser.password}
                    onChange={(e) =>
                      setNewUser({
                        ...newUser,
                        password: e.target.value,
                      })
                    }
                    className="w-full border border-slate-300 rounded px-4 py-3 mt-2"
                  />
                </div>

                <div>
                  <label className="text-sm text-slate-600">Role</label>

                  <select
                    value={newUser.role_id}
                    onChange={(e) =>
                      setNewUser({
                        ...newUser,
                        role_id: Number(e.target.value),
                      })
                    }
                    className="w-full border border-slate-300 rounded px-4 py-3 mt-2"
                  >
                    <option value={3}>Student</option>
                    <option value={2}>Teacher</option>
                    <option value={1}>Admin</option>
                  </select>
                </div>
              </div>

              {/* Footer */}

              <div className="border-t border-slate-200 px-6 py-4 flex justify-end gap-3">
                <button
                  onClick={() => setShowAddModal(false)}
                  className="border border-slate-300 px-5 py-2 rounded"
                >
                  Cancel
                </button>

                <button
                  onClick={createUser}
                  className="bg-green-700 text-white px-5 py-2 rounded"
                >
                  Create User
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getToken } from "../utils/auth";
import Sidebar from "../components/Sidebar";
// import axios from "axios";

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedLevel, setSelectedLevel] = useState("All");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [categories, setCategories] = useState([]);
  // const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [newCategory, setNewCategory] = useState("");
  const [showCategoryModal, setShowCategoryModal] = useState(false);
const [showManageCategoryModal, setShowManageCategoryModal] = useState(false);
  const deleteCategory = async (id) => {
  try {
    const res = await fetch(
      `http://localhost:5000/api/v1/categories/${id}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${getToken()}`
        }
      }
    );

    const data = await res.json();

    if (!res.ok) {
      alert(data.message);
      return;
    }

    alert("Category deleted successfully");

    fetchCategories();
  } catch (err) {
    console.error(err);
  }
};
  const createCategory = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/v1/categories", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getToken()}`,
        },
        body: JSON.stringify({
          name: newCategory,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message);
        return;
      }

      alert("Category created successfully");

      setNewCategory("");
      setShowCategoryModal(false);

      fetchCategories();
    } catch (err) {
      console.error(err);
    }
  };
  const fetchCategories = async () => {
    const res = await fetch("http://localhost:5000/api/v1/categories", {
      headers: {
        Authorization: `Bearer ${getToken()}`,
      },
    });

    const data = await res.json();
    console.log("CATEGORIES:", data);
    console.log(Array.isArray(data));
    setCategories(data);
  };
  const [editingCourse, setEditingCourse] = useState({
    id: "",
    title: "",
    description: "",
    category: "",
    price: "",
    level: "",
    teacher_id: "",
  });
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedCourseId, setSelectedCourseId] = useState(null);
  const deleteCourse = async () => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/v1/courses/${selectedCourseId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${getToken()}`,
          },
        },
      );

      const data = await res.json();

      if (!res.ok) {
        alert(data.message);
        return;
      }

      alert("Course deleted successfully");

      setShowDeleteModal(false);
      setSelectedCourseId(null);

      fetchCourses();
    } catch (err) {
      console.error(err);
    }
  };
  const navigate = useNavigate();

  const [newCourse, setNewCourse] = useState({
  title: "",
  description: "",
  category: "",
  price: "",
  level: "Beginner",
  teacher_id: "",
  start_date: "",
  duration_months: 3,
});

  const createCourse = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/v1/courses", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getToken()}`,
        },
        body: JSON.stringify(newCourse),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message);
        return;
      }

      alert("Course created successfully");

      setShowAddModal(false);

      setNewCourse({
        title: "",
        description: "",
        category: "",
        price: "",
        level: "Beginner",
        teacher_id: "",
      });

      fetchCourses(); // refresh table
    } catch (err) {
      console.error(err);
    }
  };
  const fetchCourses = async () => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/v1/courses?category=${selectedCategory}&level=${selectedLevel}&search=${searchTerm}`,
        {
          headers: {
            Authorization: `Bearer ${getToken()}`,
          },
        },
      );

      const data = await res.json();

      setCourses(data);
    } catch (err) {
      console.error(err);
    }
  };
  useEffect(() => {
    fetchCourses();
    fetchCategories();
  }, [selectedCategory, selectedLevel, searchTerm]);
  const updateCourse = async () => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/v1/courses/${editingCourse.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${getToken()}`,
          },
          body: JSON.stringify(editingCourse),
        },
      );

      const data = await res.json();

      if (!res.ok) {
        alert(data.message);
        return;
      }

      alert("Course updated successfully");

      setShowEditModal(false);

      fetchCourses();
    } catch (err) {
      console.error(err);
    }
  };
  return (
    <>
      <div className="min-h-screen bg-white/10 flex">
        <Sidebar />

        <main className="flex-1 ml-64 p-8 bg-slate-50 min-h-screen">
          {/* Header */}
          <div className="mt-10 flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-slate-800">Courses</h1>

              <p className="text-slate-500 mt-1">
                Manage Islamic learning courses
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setShowAddModal(true)}
                className="bg-green-700 hover:bg-green-800 text-white px-4 py-2 rounded"
              >
                + Course
              </button>
              <button
  onClick={() => setShowCategoryModal(true)}
  className="bg-green-700 text-white px-4 py-2 rounded"
>
  + Category
</button>

<button
  onClick={() => setShowManageCategoryModal(true)}
  className="bg-blue-700 text-white px-4 py-2 rounded"
>
  📂 Categories
</button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white border rounded p-5 shadow-sm">
              <p className="text-slate-500 text-sm">Total Courses</p>

              <h2 className="text-3xl font-bold text-slate-800 mt-2">10</h2>
            </div>

            <div className="bg-white border rounded p-5 shadow-sm">
              <p className="text-slate-500 text-sm">Quran Courses</p>

              <h2 className="text-3xl font-bold text-blue-700 mt-2">3</h2>
            </div>

            <div className="bg-white border rounded p-5 shadow-sm">
              <p className="text-slate-500 text-sm">Beginner</p>

              <h2 className="text-3xl font-bold text-green-700 mt-2">5</h2>
            </div>

            <div className="bg-white border rounded p-5 shadow-sm">
              <p className="text-slate-500 text-sm">Advanced</p>

              <h2 className="text-3xl font-bold text-purple-700 mt-2">2</h2>
            </div>
          </div>

          {/* Filters */}
          <div className="bg-white border rounded p-5 mb-6">
            <div className="grid md:grid-cols-3 gap-4">
              <input
                type="text"
                placeholder="Search courses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="border rounded px-4 py-3"
              />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="border rounded px-4 py-3"
              >
                <option value="All">All Categories</option>

                {Array.isArray(categories) &&
                  categories.map((cat) => (
                    <option key={cat.id} value={cat.name}>
                      {cat.name}
                    </option>
                  ))}
              </select>

              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="border rounded px-4 py-3"
              >
                <option value="All">All Levels</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
          </div>

          {/* Table */}
          <div className="bg-white border rounded shadow-sm overflow-hidden">
            <table className="w-full">
              <thead className="bg-slate-50 border-b">
                <tr>
                  <th className="text-left px-6 py-4 text-slate-500">Course</th>

                  <th className="text-left px-6 py-4 text-slate-500">
                    Category
                  </th>

                  <th className="text-left px-6 py-4 text-slate-500">Price</th>

                  <th className="text-left px-6 py-4 text-slate-500">Level</th>

                  <th className="text-left px-6 py-4 text-slate-500">Assign</th>

                  <th className="text-left px-6 py-4 text-slate-500">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {courses.length > 0 ? (
                  courses.map((course) => (
                    <tr
                      key={course.id}
                      className="border-b hover:bg-slate-50 transition"
                    >
                      {/* Course Info */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={
                              course.thumbnail ||
                              "https://via.placeholder.com/50"
                            }
                            className="w-12 h-12 rounded-lg object-cover border"
                            alt="course"
                          />
                          <div>
                            <p className=" text-slate-800 text-[15px] font-bold">
                              {course.title}
                            </p>
                            <p className="text-xs text-slate-400">
                              ID #{course.id}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="px-6 py-4">
                        <span className="px-3 py-1 text-xs rounded-full bg-blue-50 text-blue-700">
                          {course.category}
                        </span>
                      </td>

                      {/* Price */}
                      <td className="px-6 py-4 font-medium text-slate-700">
                        ₹ {course.price}
                      </td>

                      {/* Level */}
                      <td className="px-6 py-4">
                        <span className="px-3 py-1 text-xs rounded-full bg-green-50 text-green-700">
                          {course.level}
                        </span>
                      </td>

                      {/* Teacher */}
                      <td className="px-6 py-4 text-slate-600">
                        {course.teacher_name || "Not Assigned"}
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-4">
                        <div className="flex gap-3">
                          <button
                            onClick={() => navigate(`/courses/${course.id}`)}
                            className="text-blue-600 hover:text-blue-800 text-sm"
                          >
                            View
                          </button>

                          <button
                            className="text-green-600 hover:text-green-800 text-sm"
                            onClick={() => {
                              setEditingCourse(course);
                              setShowEditModal(true);
                            }}
                          >
                            Edit
                          </button>

                          <button
                            onClick={() => {
                              setSelectedCourseId(course.id);
                              setShowDeleteModal(true);
                            }}
                            className="text-red-600 hover:text-red-800 text-sm"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="6"
                      className="text-center py-10 text-slate-400"
                    >
                      No courses found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </main>
      </div>
      {showAddModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-xl rounded shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Create Course</h2>

            <div className="space-y-4">
              <input
                placeholder="Title"
                value={newCourse.title}
                onChange={(e) =>
                  setNewCourse({ ...newCourse, title: e.target.value })
                }
                className="w-full border p-2 rounded"
              />

              <textarea
                placeholder="Description"
                value={newCourse.description}
                onChange={(e) =>
                  setNewCourse({ ...newCourse, description: e.target.value })
                }
                className="w-full border p-2 rounded"
              />

              <input
                placeholder="Category"
                value={newCourse.category}
                onChange={(e) =>
                  setNewCourse({ ...newCourse, category: e.target.value })
                }
                className="w-full border p-2 rounded"
              />

              <input
                placeholder="Price"
                type="number"
                value={newCourse.price}
                onChange={(e) =>
                  setNewCourse({ ...newCourse, price: e.target.value })
                }
                className="w-full border p-2 rounded"
              />

              <select
                value={newCourse.level}
                onChange={(e) =>
                  setNewCourse({ ...newCourse, level: e.target.value })
                }
                className="w-full border p-2 rounded"
              >
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>

              <input
                placeholder="Teacher ID"
                value={newCourse.teacher_id}
                onChange={(e) =>
                  setNewCourse({ ...newCourse, teacher_id: e.target.value })
                }
                className="w-full border p-2 rounded"
              />
 <input
  type="date"
  value={newCourse.start_date || ""}
  onChange={(e) =>
    setNewCourse({
      ...newCourse,
      start_date: e.target.value
    })
  }
  className="w-full border p-2 rounded"
/>

<input
  type="number"
  placeholder="Duration (Months)"
  value={newCourse.duration_months || ""}
  onChange={(e) =>
    setNewCourse({
      ...newCourse,
      duration_months: e.target.value
    })
  }
  className="w-full border p-2 rounded"
/>
            </div>

            <div className="flex justify-end gap-3 mt-5">
              <button
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 border rounded"
              >
                Cancel
              </button>

              <button
                onClick={createCourse}
                className="bg-green-700 text-white px-4 py-2 rounded"
              >
                Create
              </button>
            </div>
          </div>
        </div>
      )}
      {showEditModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-xl rounded shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Edit Course</h2>

            <div className="space-y-4">
              <input
                className="w-full border p-2 rounded"
                value={editingCourse.title}
                onChange={(e) =>
                  setEditingCourse({
                    ...editingCourse,
                    title: e.target.value,
                  })
                }
              />

              <textarea
                className="w-full border p-2 rounded"
                value={editingCourse.description}
                onChange={(e) =>
                  setEditingCourse({
                    ...editingCourse,
                    description: e.target.value,
                  })
                }
              />

              <input
                className="w-full border p-2 rounded"
                value={editingCourse.category}
                onChange={(e) =>
                  setEditingCourse({
                    ...editingCourse,
                    category: e.target.value,
                  })
                }
              />

              <input
                type="number"
                className="w-full border p-2 rounded"
                value={editingCourse.price}
                onChange={(e) =>
                  setEditingCourse({
                    ...editingCourse,
                    price: e.target.value,
                  })
                }
              />

              <select
                className="w-full border p-2 rounded"
                value={editingCourse.level}
                onChange={(e) =>
                  setEditingCourse({
                    ...editingCourse,
                    level: e.target.value,
                  })
                }
              >
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>

              <input
                className="w-full border p-2 rounded"
                value={editingCourse.teacher_id}
                onChange={(e) =>
                  setEditingCourse({
                    ...editingCourse,
                    teacher_id: e.target.value,
                  })
                }
              />
            </div>

            <div className="flex justify-end gap-3 mt-5">
              <button
                className="border px-4 py-2 rounded"
                onClick={() => setShowEditModal(false)}
              >
                Cancel
              </button>

              <button
                className="bg-green-700 text-white px-4 py-2 rounded"
                onClick={updateCourse}
              >
                Update
              </button>
            </div>
          </div>
        </div>
      )}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
                <span className="text-red-600 text-2xl">⚠️</span>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-slate-800">
                  Delete Course
                </h2>

                <p className="text-sm text-slate-500">
                  This action cannot be undone.
                </p>
              </div>
            </div>

            <p className="text-slate-600 mb-6">
              Are you sure you want to delete this course?
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => {
                  setShowDeleteModal(false);
                  setSelectedCourseId(null);
                }}
                className="px-4 py-2 border rounded-lg hover:bg-slate-100"
              >
                Cancel
              </button>

              <button
                onClick={deleteCourse}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
     {showCategoryModal && (
<div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
  <div className="bg-white w-full max-w-md rounded-xl p-6">

    <h2 className="text-xl font-bold mb-4">
      Add Category
    </h2>

    <input
      value={newCategory}
      onChange={(e)=>setNewCategory(e.target.value)}
      className="w-full border p-3 rounded"
      placeholder="Category name"
    />

    <div className="flex justify-end gap-3 mt-5">
      <button
        onClick={()=>setShowCategoryModal(false)}
        className="border px-4 py-2 rounded"
      >
        Cancel
      </button>

      <button
        onClick={createCategory}
        className="bg-green-700 text-white px-4 py-2 rounded"
      >
        Create
      </button>
    </div>

  </div>
</div>
)}
 {showManageCategoryModal && (
<div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
  <div className="bg-white w-full max-w-md rounded-xl p-6">

    <h2 className="text-xl font-bold mb-4">
      Manage Categories
    </h2>

    <div className="space-y-3 max-h-80 overflow-y-auto">

      {categories.map((cat) => (
        <div
          key={cat.id}
          className="flex justify-between items-center border p-3 rounded"
        >
          <span>{cat.name}</span>

          <button
            onClick={() => deleteCategory(cat.id)}
            className="text-red-600"
          >
            Delete
          </button>

        </div>
      ))}

    </div>

    <button
      onClick={() => setShowManageCategoryModal(false)}
      className="mt-5 w-full border py-2 rounded"
    >
      Close
    </button>

  </div>
</div>
)}
    </>
  );
}

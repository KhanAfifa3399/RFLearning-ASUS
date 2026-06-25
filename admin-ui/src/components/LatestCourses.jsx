export default function LatestCourses() {

    const courses = [
        {
            title: "Quran Memorization",
            category: "Quran",
            teacher: "Muhammad Ali",
            status: "Published"
        },
        {
            title: "Tajweed Basics",
            category: "Quran",
            teacher: "Abdullah Khan",
            status: "Active"
        },
        {
            title: "Arabic Language",
            category: "Language",
            teacher: "Ahmed Yusuf",
            status: "Draft"
        }
    ];

    const getStatusStyle = (status) => {

        switch (status) {

            case "Published":
                return "bg-green-50 text-green-700";

            case "Active":
                return "bg-blue-50 text-blue-700";

            case "Draft":
                return "bg-yellow-50 text-yellow-700";

            default:
                return "bg-slate-50 text-slate-700";
        }

    };

    return (

        <div className="bg-white border border-slate-200 rounded shadow-sm p-6">

            {/* Header */}

            <div className="flex justify-between items-center mb-6">

                <div>

                    <h2 className="font-semibold text-slate-800">
                        Latest Courses
                    </h2>

                    <p className="text-sm text-slate-400 mt-1">
                        Recently added learning content
                    </p>

                </div>

                <button className="text-sm text-green-700 hover:text-green-800">
                    View All
                </button>

            </div>

            {/* Table */}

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
                                Status
                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {courses.map((course, index) => (

                            <tr
                                key={index}
                                className="border-b border-slate-100 hover:bg-slate-50"
                            >

                                <td className="py-4">

                                    <div>

                                        <p className="font-medium text-slate-700">
                                            {course.title}
                                        </p>

                                        <p className="text-xs text-slate-400 mt-1">
                                            Learning Resource
                                        </p>

                                    </div>

                                </td>

                                <td className="text-slate-600">
                                    {course.category}
                                </td>

                                <td className="text-slate-600">
                                    {course.teacher}
                                </td>

                                <td>

                                    <span
                                        className={`px-3 py-1 rounded text-sm ${getStatusStyle(course.status)}`}
                                    >
                                        {course.status}
                                    </span>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </div>

    );

}
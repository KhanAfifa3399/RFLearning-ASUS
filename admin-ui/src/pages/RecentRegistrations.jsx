export default function RecentRegistrations() {

    const registrations = [
        {
            name: "Abdullah Ahmed",
            role: "Student",
            course: "Quran Memorization",
            date: "Today"
        },
        {
            name: "Muhammad Ali",
            role: "Teacher",
            course: "Arabic Language",
            date: "Yesterday"
        },
        {
            name: "Fatima Khan",
            role: "Student",
            course: "Tajweed Basics",
            date: "2 days ago"
        }
    ];

    return (
        <div className="bg-white border border-slate-200 rounded shadow-sm p-6">

            <div className="flex justify-between items-center mb-6">

                <div>

                    <h2 className="font-semibold text-slate-800">
                        Recent Registrations
                    </h2>

                    <p className="text-sm text-slate-400 mt-1">
                        Latest enrolled members
                    </p>

                </div>

                <button className="text-sm text-green-700">
                    View All
                </button>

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
                            Course
                        </th>

                        <th className="text-left py-3 text-sm text-slate-500">
                            Joined
                        </th>

                    </tr>

                </thead>

                <tbody>

                    {registrations.map((item, index) => (

                        <tr key={index} className="border-b border-slate-100">

                            <td className="py-4 text-slate-700">
                                {item.name}
                            </td>

                            <td>

                                <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded text-sm">
                                    {item.role}
                                </span>

                            </td>

                            <td className="text-slate-600">
                                {item.course}
                            </td>

                            <td className="text-slate-500 text-sm">
                                {item.date}
                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    );

}
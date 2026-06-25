export default function LatestUsers() {

    const users = [
        {
            name: "Abdullah Ahmed",
            role: "Student",
            status: "Active",
            joined: "Today"
        },
        {
            name: "Muhammad Ali",
            role: "Teacher",
            status: "Active",
            joined: "Yesterday"
        },
        {
            name: "Fatima Khan",
            role: "Student",
            status: "Active",
            joined: "This Week"
        }
    ];

    return (
        <div className="bg-white border border-slate-200 rounded shadow-sm p-6">

            <div className="flex justify-between mb-6">

                <div>

                    <h2 className="font-semibold text-slate-800">
                        Latest Users
                    </h2>

                    <p className="text-sm text-slate-400 mt-1">
                        Recently registered accounts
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
                            Status
                        </th>

                        <th className="text-left py-3 text-sm text-slate-500">
                            Joined
                        </th>

                    </tr>

                </thead>

                <tbody>

                    {users.map((user, index) => (

                        <tr
                            key={index}
                            className="border-b border-slate-100"
                        >

                            <td className="py-4 text-slate-700">
                                {user.name}
                            </td>

                            <td>

                                <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded text-sm">

                                    {user.role}

                                </span>

                            </td>

                            <td>

                                <span className="bg-green-50 text-green-700 px-3 py-1 rounded text-sm">

                                    {user.status}

                                </span>

                            </td>

                            <td className="text-slate-500 text-sm">
                                {user.joined}
                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    );
}
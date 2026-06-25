export default function RecentActivity() {

    const activities = [
        {
            title: "New course published",
            description: "Quran Memorization",
            time: "1 hour ago"
        },
        {
            title: "Teacher account created",
            description: "Faculty Management",
            time: "Today"
        },
        {
            title: "Lecture uploaded",
            description: "Media Library",
            time: "15 mins ago"
        },
        {
            title: "Student registrations increased",
            description: "Community",
            time: "This Week"
        }
    ];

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

                {activities.map((item, index) => (

                    <div
                        key={index}
                        className="flex justify-between border-b border-slate-100 pb-4"
                    >

                        <div>

                            <h4 className="text-slate-700 font-medium">
                                {item.title}
                            </h4>

                            <p className="text-sm text-slate-400 mt-1">
                                {item.description}
                            </p>

                        </div>

                        <span className="text-xs text-slate-400">
                            {item.time}
                        </span>

                    </div>

                ))}

            </div>

        </div>
    );
}
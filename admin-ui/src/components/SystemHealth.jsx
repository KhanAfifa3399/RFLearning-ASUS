export default function SystemHealth() {

    const health = [
        ["API Status", "Healthy"],
        ["Database", "Connected"],
        ["Storage", "Available"],
        ["Server", "Running"],
        ["Environment", "Production"],
        ["Version", "v1.0.0"]
    ];

    return (

        <div className="bg-white border border-slate-200 rounded shadow-sm p-6">

            <div className="mb-6">

                <h2 className="font-semibold text-slate-800">
                    System Health
                </h2>

                <p className="text-sm text-slate-400 mt-1">
                    Current infrastructure status
                </p>

            </div>

            <div className="space-y-5">

                {health.map(([label, value], index) => (

                    <div
                        key={index}
                        className="flex justify-between"
                    >

                        <span className="text-slate-600">
                            {label}
                        </span>

                        <span className="font-medium text-green-600">
                            {value}
                        </span>

                    </div>

                ))}

            </div>

        </div>

    );
}
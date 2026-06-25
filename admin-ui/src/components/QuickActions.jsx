export default function QuickActions() {
  return (
    <div className="bg-white border border-slate-200 rounded shadow-sm p-6">

      <div className="flex justify-between mb-6">

        <div>

          <h2 className="font-semibold text-slate-800">
            Quick Actions
          </h2>

          <p className="text-sm text-slate-400 mt-1">
            Frequently used operations
          </p>

        </div>

      </div>

      <div className="grid grid-cols-2 gap-4">

        <button className="border border-slate-200 p-4 rounded hover:bg-slate-50 text-left">
          <p className="font-medium text-slate-700">
            Create Course
          </p>

          <p className="text-xs text-slate-400 mt-1">
            Add new learning content
          </p>
        </button>

        <button className="border border-slate-200 p-4 rounded hover:bg-slate-50 text-left">
          <p className="font-medium text-slate-700">
            Upload Lecture
          </p>

          <p className="text-xs text-slate-400 mt-1">
            Video and media resources
          </p>
        </button>

        <button className="border border-slate-200 p-4 rounded hover:bg-slate-50 text-left">
          <p className="font-medium text-slate-700">
            Create Teacher
          </p>

          <p className="text-xs text-slate-400 mt-1">
            Faculty management
          </p>
        </button>

        <button className="border border-slate-200 p-4 rounded hover:bg-slate-50 text-left">
          <p className="font-medium text-slate-700">
            Send Notification
          </p>

          <p className="text-xs text-slate-400 mt-1">
            Broadcast announcements
          </p>
        </button>

      </div>

    </div>
  );
}
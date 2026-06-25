export default function StatsCard({
  title,
  value,
  subtitle,
  meta,
  status
}) {

  return (
    <div className="bg-white border border-slate-200 rounded shadow-sm p-6">

      <div className="flex justify-between">

        <div>

          <h3 className="font-semibold text-slate-700">
            {title}
          </h3>

          <p className="text-xs text-slate-400 mt-1">
            {subtitle}
          </p>

        </div>

        <span className="text-xs text-slate-400">
          {meta}
        </span>

      </div>

      <h1 className="text-4xl font-bold text-slate-800 mt-5">
        {value}
      </h1>

      <div className="flex justify-between mt-6">

        <span className="text-xs text-slate-500">
          System Record
        </span>

        <span className="text-xs text-green-600">
          {status}
        </span>

      </div>

    </div>
  );
}
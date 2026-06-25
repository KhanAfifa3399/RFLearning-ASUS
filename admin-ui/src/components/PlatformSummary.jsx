import React from 'react'

function PlatformSummary() {
  return (
    <div className="bg-white border border-slate-200 rounded shadow-sm p-6">

   

    <div >

        <h2 className="font-semibold text-slate-800">
            Platform Summary
        </h2>

        <p className="text-sm text-slate-400 mt-1 mb-6">
            Operational information
        </p>

        <div className="space-y-5">

            <div className="flex justify-between">
                <span className="text-slate-600">Course Catalog</span>
                <span className="font-medium text-slate-800">Active</span>
            </div>

            <div className="flex justify-between">
                <span className="text-slate-600">Media Library</span>
                <span className="font-medium text-slate-800">Available</span>
            </div>

            <div className="flex justify-between">
                <span className="text-slate-600">Authentication</span>
                <span className="font-medium text-slate-800">Running</span>
            </div>

            <div className="flex justify-between">
                <span className="text-slate-600">Notifications</span>
                <span className="font-medium text-slate-800">Enabled</span>
            </div>

        </div>

    </div>

</div>
  )
}

export default PlatformSummary
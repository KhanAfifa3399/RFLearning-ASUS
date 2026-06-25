import { useState } from "react";

export default function Topbar() {

    return (

        <div className="bg-white border border-slate-200 rounded p-5 shadow-sm mb-6">

            <div className="flex items-center justify-between">

                {/* Left */}

                <div>

                    <h1 className="text-2xl font-bold text-slate-800">
                        Dashboard
                    </h1>

                    <p className="text-sm text-slate-500 mt-1">
                        Platform analytics and content overview
                    </p>

                </div>

                {/* Right */}

                <div className="flex items-center gap-8">

                    <div className="text-right">

                        <p className="text-xs text-slate-400">
                            Environment
                        </p>

                        <p className="text-sm font-medium text-slate-700">
                            Production
                        </p>

                    </div>

                    <div className="text-right">

                        <p className="text-xs text-slate-400">
                            Last Login
                        </p>

                        <p className="text-sm font-medium text-slate-700">
                            Today 09:30 AM
                        </p>

                    </div>

                    <div className="border-l pl-6">

                        <p className="text-xs text-slate-400">
                            Logged In As
                        </p>

                        <p className="font-semibold text-slate-800">
                            Super Admin
                        </p>

                    </div>

                </div>

            </div>

        </div>

    );
}
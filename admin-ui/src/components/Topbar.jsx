import { useEffect, useState } from "react";
import { getToken } from "../utils/auth";

export default function Topbar() {
const [user, setUser] = useState(null);

 useEffect(() => {
    const loadProfile = async () => {
      try {
        const res = await fetch(
          "http://localhost:5000/api/auth/profile",
          {
            headers: {
              Authorization: `Bearer ${getToken()}`
            }
          }
        );

        const data = await res.json();
        setUser(data);

      } catch (err) {
        console.error(err);
      }
    };

    loadProfile();
  }, []);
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
  {user?.last_login
    ? new Date(user.last_login).toLocaleString()
    : "Never"}
</p>

                    </div>

                    <div className="border-l pl-6">

                        <p className="text-xs text-slate-400">
                            Logged In As
                        </p>

                       <p className="font-semibold text-slate-800">
  {user?.full_name || "Admin"}
</p>

                    </div>

                </div>

            </div>

        </div>

    );
}
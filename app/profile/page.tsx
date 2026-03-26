"use client";

import { useState }    from "react";
import { useAuth }     from "@/hooks/useAuth";
import { useRouter }   from "next/navigation";
import { formatDate }  from "@/lib/utils";

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const router           = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    setLoggingOut(true);
    await logout();
    router.push("/");
  }

  if (!user) return <div className="p-8 text-slate-500">Please log in to view your profile.</div>;

  return (
    <div className="mx-auto max-w-lg px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold text-slate-800">My Profile</h1>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-6 flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 text-2xl font-bold text-blue-600">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="text-lg font-semibold text-slate-800">{user.name}</p>
            <p className="text-sm text-slate-500">{user.email}</p>
          </div>
        </div>

        <div className="space-y-3 text-sm text-slate-600">
          <div className="flex justify-between">
            <span>Role</span>
            <span className="font-medium capitalize text-slate-800">{user.role}</span>
          </div>
          <div className="flex justify-between">
            <span>Member since</span>
            <span className="font-medium text-slate-800">{formatDate(user.createdAt)}</span>
          </div>
        </div>

        <button
          onClick={handleLogout}
          disabled={loggingOut}
          className="mt-6 w-full rounded-lg border border-red-200 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-60"
        >
          {loggingOut ? "Logging out…" : "Log Out"}
        </button>
      </div>
    </div>
  );
}
"use client";

import { useAuth }         from "@/hooks/useAuth";
import { useRouter }       from "next/navigation";
import { useEffect }       from "react";
import Link                from "next/link";

export default function DashboardPage() {
  const { user, isAuthed, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && (!isAuthed || user?.role !== "retailer")) {
      router.push("/login");
    }
  }, [loading, isAuthed, user]);

  if (loading) return <div className="p-8 text-slate-500">Loading…</div>;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="mb-2 text-3xl font-bold text-slate-800">Dashboard</h1>
      <p className="mb-8 text-slate-500">Welcome back, {user?.name}!</p>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Manage Products", href: "/dashboard/products", icon: "📦" },
          { label: "Analytics",       href: "/dashboard/analytics", icon: "📊" },
          { label: "My Profile",      href: "/profile",             icon: "👤" },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-xl border border-slate-200 bg-white p-6 text-center shadow-sm transition hover:border-blue-400"
          >
            <div className="mb-2 text-3xl">{item.icon}</div>
            <p className="font-semibold text-slate-700">{item.label}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
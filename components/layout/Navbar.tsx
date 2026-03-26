"use client";

import Link       from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { SearchBar } from "@/components/ui/SearchBar";

export function Navbar() {
  const { user, isAuthed, loading } = useAuth();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">

        {/* Logo */}
        <Link href="/" className="shrink-0 text-lg font-bold text-blue-600">
          📍 NearbyStores
        </Link>

        {/* Search — hidden on mobile */}
        <div className="hidden flex-1 md:block">
          <SearchBar />
        </div>

        {/* Nav links */}
        <nav className="flex items-center gap-2 text-sm">
          {!loading && (
            <>
              {isAuthed ? (
                <>
                  {user?.role === "retailer" && (
                    <Link
                      href="/dashboard"
                      className="rounded-lg px-3 py-2 text-slate-600 hover:bg-slate-100"
                    >
                      Dashboard
                    </Link>
                  )}
                  <Link
                    href="/profile"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-600"
                  >
                    {user?.name.charAt(0).toUpperCase()}
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="rounded-lg px-3 py-2 text-slate-600 hover:bg-slate-100"
                  >
                    Login
                  </Link>
                  <Link
                    href="/signup"
                    className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
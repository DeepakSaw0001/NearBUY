import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white px-4 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-slate-500 sm:flex-row">
        <p className="font-semibold text-slate-700">📍 NearbyStores</p>

        <nav className="flex gap-6">
          <Link href="/"          className="hover:text-blue-600">Home</Link>
          <Link href="/products"  className="hover:text-blue-600">Products</Link>
          <Link href="/signup?role=retailer" className="hover:text-blue-600">List Your Store</Link>
        </nav>

        <p>© {new Date().getFullYear()} NearbyStores. All rights reserved.</p>
      </div>
    </footer>
  );
}
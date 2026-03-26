import Link from "next/link";
import { SearchBar }         from "@/components/ui/SearchBar";
import { PRODUCT_CATEGORIES } from "@/lib/constants";

export default function HomePage() {
  return (
    <div className="flex flex-col items-center">

      {/* Hero */}
      <section className="w-full bg-gradient-to-br from-blue-600 to-blue-800 px-4 py-20 text-center text-white">
        <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">
          Find Products at Stores Near You
        </h1>
        <p className="mb-8 text-lg text-blue-100">
          Compare prices, check availability, and visit offline to buy.
        </p>
        <div className="mx-auto max-w-xl">
          <SearchBar />
        </div>
      </section>

      {/* Categories */}
      <section className="w-full max-w-6xl px-4 py-12">
        <h2 className="mb-6 text-2xl font-semibold text-slate-800">
          Browse by Category
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {PRODUCT_CATEGORIES.map((cat) => (
            <Link
              key={cat}
              href={`/products?category=${encodeURIComponent(cat)}`}
              className="rounded-xl border border-slate-200 bg-white p-4 text-center text-sm font-medium text-slate-700 shadow-sm transition hover:border-blue-400 hover:text-blue-600"
            >
              {cat}
            </Link>
          ))}
        </div>
      </section>

      {/* CTA for Retailers */}
      <section className="w-full bg-slate-50 px-4 py-12 text-center">
        <h2 className="mb-2 text-2xl font-semibold text-slate-800">
          Are you a Retailer?
        </h2>
        <p className="mb-6 text-slate-500">
          List your store and products to reach customers nearby.
        </p>
        <Link
          href="/signup?role=retailer"
          className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
        >
          Register Your Store →
        </Link>
      </section>

    </div>
  );
}
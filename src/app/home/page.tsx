"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";

function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function checkAuth() {
      try {
        const response = await fetch("/api/profile", {
          cache: "no-store",
        });

        setIsLoggedIn(response.ok);
      } catch (error) {
        setIsLoggedIn(false);
      } finally {
        setLoading(false);
      }
    }

    checkAuth();
  }, []);

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-20">
        {!loading && !isLoggedIn && (
          <div className="flex justify-end gap-3">
            <Link
              href="/login"
              className="rounded-lg border border-emerald-600 px-3 py-2 text-sm font-medium text-emerald-700 hover:bg-emerald-50"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="rounded-lg bg-emerald-600 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-700"
            >
              Register
            </Link>
          </div>
        )}

        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="space-y-6">
            <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700">
              New Collection 2026
            </span>
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
              Nova Cart
            </h1>
            <p className="max-w-lg text-lg text-slate-600">
              Discover everyday essentials crafted for comfort and style. Browse
              our latest arrivals and enjoy free shipping on your first order.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                className="rounded-md bg-emerald-700 px-5 py-3 font-medium text-white transition hover:bg-emerald-800"
                href="/products"
              >
                Shop Now
              </Link>
              <Link
                className="rounded-md border border-slate-300 px-5 py-3 font-medium text-slate-700 transition hover:bg-white"
                href="/categories"
              >
                View Catalog
              </Link>
            </div>
          </div>

          <div className="w-full">
            <img
              className="h-80 w-full rounded-lg object-cover shadow-sm md:h-96"
              src="/images/download.jpg"
              alt="Featured Store Product"
            />
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;


"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import SearchBar from "./SearchBar";

function NavBar() {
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
    <nav className="sticky top-0 z-50 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-2.5 shadow-sm sm:px-6">

      <div className="flex items-center">
        <Link href="/home" className="flex items-center no-underline">
          <img
            src="/images/download.jpg"
            alt="Featured Store Product"
            className="h-12 w-auto object-contain"
          />
        </Link>
      </div>

      <SearchBar />

      <ul className="m-0 flex list-none items-center gap-3 p-0 sm:gap-6">

        <li>
          <Link href="/home" className="text-sm font-medium text-slate-700 hover:text-emerald-700 sm:text-base">
            Home
          </Link>
        </li>

        <li>
          <Link href="/products" className="text-sm font-medium text-slate-700 hover:text-emerald-700 sm:text-base">
            Products
          </Link>
        </li>

        <li>
          <Link href="/categories" className="text-sm font-medium text-slate-700 hover:text-emerald-700 sm:text-base">
            Categories
          </Link>
        </li>

        <li>
          <Link href="/contact" className="text-sm font-medium text-slate-700 hover:text-emerald-700 sm:text-base">
            Contact
          </Link>
        </li>

        <li>
          <Link href="/about" className="text-sm font-medium text-slate-700 hover:text-emerald-700 sm:text-base">
            About
          </Link>
        </li>

        {!loading && (
          <>
            {isLoggedIn ? (
              <>
                <li>
                  <Link
                    href="/cart"
                    className="text-sm font-medium text-slate-700 hover:text-emerald-700 sm:text-base"
                  >
                    Cart
                  </Link>
                </li>

                <li>
                  <Link
                    href="/profile"
                    className="text-sm font-medium text-slate-700 hover:text-emerald-700 sm:text-base"
                  >
                    Profile
                  </Link>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link
                    href="/login"
                    className="rounded-lg border border-emerald-600 px-3 py-2 text-sm font-medium text-emerald-700 hover:bg-emerald-50"
                  >
                    Login
                  </Link>
                </li>

                <li>
                  <Link
                    href="/register"
                    className="rounded-lg bg-emerald-600 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-700"
                  >
                    Sign Up
                  </Link>
                </li>
              </>
            )}
          </>
        )}

      </ul>
    </nav>
  );
}

export default NavBar;

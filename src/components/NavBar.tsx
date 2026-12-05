import Link from 'next/link';
import React from 'react';
import SearchBar from './SearchBar';

function NavBar() {
  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-2.5 shadow-sm sm:px-6">
      <div className="flex items-center">
        <Link href="/" className="flex items-center no-underline">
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
          <Link href="/home" className="text-sm font-medium text-slate-700 transition-colors hover:text-emerald-700 sm:text-base">
            Home
          </Link>
        </li>
        <li>
          <Link href="/products" className="text-sm font-medium text-slate-700 transition-colors hover:text-emerald-700 sm:text-base">
            Products
          </Link>
        </li>
        <li>
          <Link href="/categories" className="text-sm font-medium text-slate-700 transition-colors hover:text-emerald-700 sm:text-base">
            Categories
          </Link>
        </li>
        <li>
          <Link href="/contact" className="text-sm font-medium text-slate-700 transition-colors hover:text-emerald-700 sm:text-base">
            Contact
          </Link>
        </li>
        <li>
          <Link href="/about" className="text-sm font-medium text-slate-700 transition-colors hover:text-emerald-700 sm:text-base">
            About
          </Link>
        </li>
        <li>
          <Link href="/cart" className="text-sm font-medium text-slate-700 transition-colors hover:text-emerald-700 sm:text-base">
            Cart
          </Link>
        </li>
        <li>
          <Link href="/profile" className="text-sm font-medium text-slate-700 transition-colors hover:text-emerald-700 sm:text-base">
            Profile
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default NavBar;

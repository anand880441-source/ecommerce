"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import fetchApi from "@/context/apiRequest";
import type ProductProps from "@/types/products";

type Product = ProductProps["product"];

export default function SearchBar() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getProducts() {
      try {
        const data = await fetchApi("/products");

        if (!data || !data.products) {
          setError(data?.message || "Could not load products.");
          setLoading(false);
          return;
        }

        setProducts(data.products);
        setLoading(false);
      } catch (err) {
        setError("Could not load products.");
        setLoading(false);
      }
    }

    getProducts();
  }, []);

  const filteredProducts = products.filter(
    (item) =>
      item.name.toLowerCase().includes(search) ||
      item.category.toLowerCase().includes(search) ||
      item.description.toLowerCase().includes(search),
  );

  return (
    <div className="relative w-full max-w-sm">
      <input
        type="search"
        value={search}
        placeholder="Search products..."
        onChange={(e) => setSearch(e.target.value.toLocaleLowerCase())}
        className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100"
      />

      {search.length > 0 && (
        <ul
          id="product-search-results"
          className="absolute left-0 right-0 top-full z-60 mt-1 max-h-80 overflow-y-auto rounded-md border border-slate-200 bg-white py-1 shadow-lg"
        >
          {loading && (
            <li className="px-3 py-2 text-sm text-slate-600" role="status">
              Loading products...
            </li>
          )}

          {!loading && error && (
            <li className="px-3 py-2 text-sm text-red-700" role="alert">
              {error}
            </li>
          )}

          {!loading &&
            !error &&
            (filteredProducts.length === 0 ? (
              <li className="px-3 py-2 text-sm text-slate-600">
                No products found.
              </li>
            ) : (
              filteredProducts.map((item) => (
                <li key={item._id}>
                  <Link
                    href={`/products/${item._id}`}
                    onClick={() => setSearch("")}
                    className="block px-3 py-2 hover:bg-slate-50"
                  >
                    <span className="block truncate text-sm font-medium text-slate-900">
                      {item.name}
                    </span>
                    <span className="block text-xs text-slate-500">
                      {item.category} · ₹ {item.price.toLocaleString("en-IN")}
                    </span>
                  </Link>
                </li>
              ))
            ))}
        </ul>
      )}
    </div>
  );
}

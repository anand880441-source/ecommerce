"use client";

import NavBar from "@/components/NavBar";
import fetchApi from "@/context/apiRequest";
import ProductProps from "@/types/products";
import Link from "next/link";
import { useEffect, useState } from "react";

type Product = ProductProps["product"];

export default function CategoriesPage() {
  const [categories, setCategories] = useState<string[] | null>(null);

  useEffect(() => {
    const getAllCategories = async () => {
      try {
        const data = await fetchApi("/products");
        const products: Product[] = data?.products ?? [];

        const uniqueCategories = [
          ...new Set(products.map((item) => item.category)),
        ];
        setCategories(uniqueCategories);
      } catch (error) {
        console.log("Something went wrong:", error);
        setCategories([]); 
      }
    };

    getAllCategories();
  }, []);

  if (categories === null) {
    return (
      <main className="min-h-screen bg-slate-50">
        {/* <NavBar /> */}
        <p className="mx-auto max-w-6xl px-4 py-6 text-slate-600">
          Loading categories...
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">
      {/* <NavBar /> */}
      <div className="mx-auto max-w-6xl space-y-4 px-4 py-6">
        <h1 className="text-2xl font-bold text-slate-900">All Categories</h1>

        {categories.length === 0 ? (
          <p className="text-slate-600">No categories found.</p>
        ) : (
          <ul className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <li
                key={category}
                className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-medium capitalize text-emerald-700 transition hover:bg-emerald-100"
              >
                <Link href={`/categories/${category}`}>{category}</Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}

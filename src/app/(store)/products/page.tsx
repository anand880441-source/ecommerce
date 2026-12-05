"use client";

import NavBar from "@/components/NavBar";
import PreviousPageButton from "@/components/PreviousPageButton";
import ProductCard from "@/components/ProductCard";
import fetchApi from "@/context/apiRequest";
import type ProductProps from "@/types/products";
import { useEffect, useState } from "react";

type Product = ProductProps["product"];

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await fetchApi('/products');

        if (!data?.products) {
          throw new Error(data.message || "Failed to load products.");
        }

        setProducts(data.products);
      } catch (error) {
        setError(
          error instanceof Error ? error.message : "Failed to load products.",
        );
      } finally {
        setIsLoading(false);
      }
    }

    loadProducts();
  }, []);

  return (
    <main className="min-h-screen bg-slate-50">
      {/* <NavBar /> */}
      <div className="mx-auto max-w-6xl px-4 py-6">
        <PreviousPageButton />
        <h1 className="mb-6 text-2xl font-bold text-slate-900">Our Products</h1>

        {isLoading && <p className="text-slate-600">Loading products...</p>}
        {error && (
          <p role="alert" className="text-red-700">
            {error}
          </p>
        )}
        {!isLoading && !error && products.length === 0 && (
          <p className="text-slate-600">No products found.</p>
        )}

        {!isLoading && !error && products.length > 0 && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

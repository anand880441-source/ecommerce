"use client";

import NavBar from "@/components/NavBar";
import PreviousPageButton from "@/components/PreviousPageButton";
import ProductCard from "@/components/ProductCard";
import fetchApi from "@/context/apiRequest";
import ProductProps from "@/types/products";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

type Product = ProductProps["product"];

function Page() {
  const { slug } = useParams<{ slug: string }>();
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    if (!slug) return;

    const getProductsByCategory = async () => {
      try {
        const data = await fetchApi(`/categories/${slug}`);

        if (!data?.products) {
          return;
        }
        setProducts(data.products);
      } catch (err) {
        console.error("Failed to fetch category products:", err);
      }
    };

    getProductsByCategory();
  }, [slug]);

  return (
    <main className="min-h-screen bg-slate-50">
      {/* <NavBar /> */}
      <div className="mx-auto max-w-6xl px-4 py-6">
        <PreviousPageButton />
        {products.length === 0 ? (
          <p className="text-slate-600">No products found.</p>
        ) : (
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

export default Page;

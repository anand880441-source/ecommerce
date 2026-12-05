"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import PreviousPageButton from "@/components/PreviousPageButton";
import NavBar from "@/components/NavBar";
import ProductProps from "@/types/products";
import fetchApi from "@/context/apiRequest";
import { useCartStore } from "@/store/cartStore";
import { toast } from "sonner";

type Product = ProductProps["product"];

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const addToCart = useCartStore((state) => state.addToCart);

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const getProduct = async () => {
      try {
        setLoading(true);
        const data = await fetchApi(`/products/${id}`);

        if (!data) {
          setError(data.message || "Unable to fetch product!");
          return;
        }

        setProduct(data.product);
      } catch (err) {
        setError("Something went wrong while loading the product.");
      } finally {
        setLoading(false);
      }
    };

    getProduct();
  }, [id]);

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-50">
        <NavBar />
        <p className="mx-auto max-w-5xl px-4 py-6 text-slate-600">
          Loading product details...
        </p>
      </main>
    );
  }

  if (error || !product) {
    return (
      <main className="min-h-screen bg-slate-50">
        <NavBar />
        <div className="mx-auto max-w-5xl px-4 py-6">
          <PreviousPageButton />
          <p className="font-medium text-red-700">
            {error || "Product not found."}
          </p>
        </div>
      </main>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
    toast.success("Added to cart!");
  };

  return (
    <main className="min-h-screen bg-slate-50">
      {/* <NavBar /> */}
      <div className="mx-auto max-w-5xl space-y-6 px-4 py-6">
        <PreviousPageButton />

        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2">
          <div className="overflow-hidden rounded-lg border border-slate-200 bg-white p-4">
            <img
              src={product.image}
              alt={product.name}
              className="h-80 w-full object-contain"
            />
          </div>

          <div className="space-y-4">
            <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase text-emerald-700">
              {product.category}
            </span>

            <h1 className="text-3xl font-bold text-slate-900">
              {product.name}
            </h1>

            <p className="text-2xl font-semibold text-emerald-700">
              ₹{product.price.toLocaleString("en-IN")}
            </p>

            <p className="leading-relaxed text-slate-600">
              {product.description}
            </p>

            <p className="text-xs text-slate-500">Product ID: {product._id}</p>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                className="rounded-md bg-emerald-700 px-5 py-2.5 font-medium text-white transition hover:bg-emerald-800"
                onClick={handleAddToCart}
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

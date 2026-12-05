"use client";

import { useCartStore } from "@/store/cartStore";
import ProductProps from "@/types/products";
import Link from "next/link";

export default function ProductCard({ product }: ProductProps) {

  return (
    <div className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md">
      <div>
        <div className="mb-4 flex h-48 w-full items-center justify-center overflow-hidden rounded-md bg-slate-50">
          <img
            src={product.image}
            alt={product.name}
            className="h-full object-contain"
          />
        </div>
        <span className="rounded bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700">
          {product.category}
        </span>
        <h2 className="mt-2 line-clamp-1 text-lg font-semibold text-slate-900">
          {product.name}
        </h2>
        <p className="mt-1 line-clamp-2 text-sm text-slate-600">
          {product.description}
        </p>
      </div>

      <div className="mt-4 flex flex-col gap-3 border-t border-slate-200 pt-3">
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-slate-900">
            ₹{product.price.toLocaleString("en-IN")}
          </span>

          <Link
            href={`/products/${product._id}`}
            className="rounded-md bg-emerald-700 px-4 py-2 text-sm text-white transition hover:bg-emerald-800"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useCartStore } from "@/store/cartStore";
import Link from "next/link";
import NavBar from "@/components/NavBar";
import {toast} from "sonner";

export default function CartPage() {
  const cart = useCartStore((state) => state.cart);
  const increaseQuantity = useCartStore((state) => state.increaseQuantity);
  const decreaseQuantity = useCartStore((state) => state.decreaseQuantity);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const total = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
  const itemCount = cart.reduce((count, item) => count + item.quantity, 0);

  return (
    <main className="min-h-screen bg-slate-100">
      {/* <NavBar /> */}
      <div className="mx-auto max-w-5xl px-4 py-10">
        <h1 className="mb-2 text-3xl font-bold text-slate-900">
          Shopping Cart
        </h1>
        <p className="mb-8 text-slate-600">
          {itemCount} {itemCount === 1 ? "item" : "items"} in your cart
        </p>

        {cart.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm">
            <p className="mb-4 text-lg text-slate-700">Your cart is empty.</p>
            <Link
              href="/products"
              className="inline-block rounded-lg bg-emerald-700 px-5 py-3 font-medium text-white hover:bg-emerald-800"
            >
              Browse products
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
            <div className="space-y-4">
              {cart.map((item) => (
                <div
                  key={item._id}
                  className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-20 w-20 rounded-lg bg-slate-50 object-contain p-2"
                  />
                  <div className="min-w-0 flex-1">
                    <h2 className="truncate font-semibold text-slate-900">
                      {item.name}
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">
                      ₹{item.price.toLocaleString("en-IN")} each
                    </p>
                    <div className="mt-3 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {decreaseQuantity(item._id); toast.success(`Removed ${item.name} from cart`)}}
                        className="h-8 w-8 rounded border border-slate-300 bg-white font-semibold hover:bg-slate-100"
                        aria-label={`Decrease ${item.name} quantity`}
                      >
                        -
                      </button>
                      <span className="min-w-8 text-center font-medium">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => {increaseQuantity(item._id); toast.success(`Added ${item.name} from cart`)}}
                        className="h-8 w-8 rounded bg-emerald-700 font-semibold text-white hover:bg-emerald-800"
                        aria-label={`Increase ${item.name} quantity`}
                      >
                        +
                      </button>
                      <button
                        type="button"
                        onClick={() => {removeFromCart(item._id); toast.success(`Removed all ${item.name}`)}}
                        className="ml-2 text-sm text-red-600 hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <p className="font-bold text-slate-900">
                    ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                  </p>
                </div>
              ))}
            </div>

            <aside className="h-fit rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="mb-4 text-lg font-bold text-slate-900">
                Order summary
              </h2>
              <div className="flex justify-between border-b border-slate-200 pb-4 text-slate-600">
                <span>Items</span>
                <span>{itemCount}</span>
              </div>
              <div className="flex justify-between py-4 text-lg font-bold text-slate-900">
                <span>Total</span>
                <span>₹{total.toLocaleString("en-IN")}</span>
              </div>
              <Link
                href="/products"
                className="block rounded-lg border border-slate-300 px-4 py-2 text-center font-medium text-slate-700 hover:bg-slate-50"
              >
                Continue shopping
              </Link>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}

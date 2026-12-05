import NavBar from "@/components/NavBar";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact Us | Nova Cart",
  description: "Get in touch with the Nova Cart support team.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <NavBar />

      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-20">

        <div className="max-w-xl">
          <p className="text-xs font-medium uppercase tracking-widest text-slate-500">
            Support
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            Let&apos;s get in touch
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Questions about an order or just want to say hello? Send us a note
            and our team will be happy to help.
          </p>
        </div>

        <div className="mt-10 grid gap-8 border-t border-slate-200 pt-8 lg:grid-cols-[0.8fr_1.2fr]">
          <aside className="space-y-8 rounded-lg border border-slate-200 bg-white p-6">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-slate-500">
                Email
              </p>
              <a
                href="mailto:anand.suthar.cg@gmail.com"
                className="mt-1.5 inline-block text-sm font-medium text-slate-800 underline decoration-slate-300 underline-offset-4 transition hover:text-emerald-700 hover:decoration-emerald-700"
              >
                anand.suthar.cg@gmail.com
              </a>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-slate-500">
                Phone
              </p>
              <a
                href="tel:+918734993991"
                className="mt-1.5 inline-block text-sm font-medium text-slate-800 underline decoration-slate-300 underline-offset-4 transition hover:text-emerald-700 hover:decoration-emerald-700"
              >
                +91 8734993991
              </a>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-slate-500">
                Hours
              </p>
              <p className="mt-1.5 text-sm font-medium text-slate-800">
                Monday–Friday, 9am–6pm
              </p>
            </div>

            <div className="border-t border-slate-200 pt-6">
              <p className="text-sm text-slate-600">
                Prefer to browse?{" "}
                <Link
                  href="/products"
                  className="font-medium text-slate-800 underline decoration-slate-300 underline-offset-4 transition hover:text-emerald-700 hover:decoration-emerald-700"
                >
                  Explore our collection
                </Link>
              </p>
            </div>
          </aside>


          <form className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-600"
                >
                  Your name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Anand Suthar"
                  className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-700"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-600"
                >
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="anand.suthar.cg@gmail.com"
                  className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-700"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="subject"
                className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-600"
              >
                What can we help with?
              </label>
              <select
                id="subject"
                name="subject"
                defaultValue=""
                className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-700 outline-none transition focus:border-emerald-700"
              >
                <option value="" disabled>
                  Choose a topic
                </option>
                <option value="order">Order status</option>
                <option value="returns">Returns and refunds</option>
                <option value="product">Product question</option>
                <option value="other">Something else</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-600"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                placeholder="How can we help?"
                className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-700"
              />
            </div>

            <button
              type="submit"
              className="rounded-md bg-emerald-700 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-emerald-800"
            >
              Send message
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}

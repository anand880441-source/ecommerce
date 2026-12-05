import NavBar from "@/components/NavBar";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us | Nova Cart",
  description: "Get to know Nova Cart and what we believe makes shopping better.",
};

const values = [
  {
    number: "01",
    title: "The everyday, considered",
    description:
      "We believe the things you use every day deserve a little extra thought. We aim to make discovering useful, well-chosen finds feel simple.",
  },
  {
    number: "02",
    title: "Shopping made simpler",
    description:
      "From browsing to checkout, we want your time here to feel clear, convenient, and easy to pick up whenever it suits you.",
  },
  {
    number: "03",
    title: "People come first",
    description:
      "Good service is part of a good shopping experience. If you have a question, our team is here to help you find an answer.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <NavBar />

      {/* Hero */}
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-20">
        <p className="text-xs font-medium uppercase tracking-widest text-slate-500">
          About Nova Cart
        </p>
        <h1 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
          Everyday shopping, with a little more thought.
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
          Nova Cart is here to make finding the things you need feel
          refreshingly simple. Explore useful finds, take your time, and make
          your everyday a little more you.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/products"
            className="rounded-md bg-emerald-700 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-emerald-800"
          >
            Explore the store
          </Link>
          <Link
            href="/contact"
            className="rounded-md border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:border-emerald-700 hover:text-emerald-700"
          >
            Say hello
          </Link>
        </div>
      </section>

      {/* Values */}
      <section className="border-t border-slate-200">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="max-w-lg">
            <p className="text-xs font-medium uppercase tracking-widest text-slate-500">
              What matters to us
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              Good shopping starts with the little things.
            </h2>
          </div>

          <div className="mt-12 grid gap-8 border-t border-slate-200 pt-10 sm:grid-cols-3">
            {values.map((value) => (
              <article key={value.number}>
                <span className="font-mono text-xs text-emerald-700">
                  {value.number}
                </span>
                <h3 className="mt-3 text-base font-semibold text-slate-900">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 px-4 py-12 sm:flex-row sm:items-center sm:px-6 sm:py-16">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-slate-900">
              Make yourself at home.
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Take a look around the store, or get in touch if we can help.
            </p>
          </div>
          <div className="flex shrink-0 gap-3">
            <Link
              href="/products"
              className="rounded-md bg-emerald-700 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-emerald-800"
            >
              Browse products
            </Link>
            <Link
              href="/contact"
              className="rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:border-emerald-700 hover:text-emerald-700"
            >
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

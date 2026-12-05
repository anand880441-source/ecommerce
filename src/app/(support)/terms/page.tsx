import NavBar from "@/components/NavBar";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service | Nova Cart",
  description: "Review the terms for using the Nova Cart online store.",
};

const termsSections = [
  {
    id: "acceptance",
    title: "Acceptance of these terms",
    paragraphs: [
      "These terms describe the conditions for browsing and shopping with Nova Cart. By accessing or using this website, you agree to follow these terms and any applicable laws.",
      "If you do not agree with these terms, please do not use the website.",
    ],
  },
  {
    id: "eligibility",
    title: "Your account",
    paragraphs: [
      "Some features may require you to provide account information. You are responsible for keeping that information accurate and for protecting your sign-in details.",
      "Please contact us promptly if you believe someone has used your account without permission. We may suspend access when needed to protect you, our customers, or the store.",
    ],
  },
  {
    id: "products",
    title: "Products and availability",
    paragraphs: [
      "We do our best to show product descriptions, images, prices, and availability accurately. Colors and other details may look different depending on your screen, and products may become unavailable without notice.",
      "We may correct listing errors or update product information at any time.",
    ],
  },
  {
    id: "orders",
    title: "Orders and payment",
    paragraphs: [
      "Placing an order is an offer to purchase the listed items. An order confirmation acknowledges that we received your request; it does not guarantee acceptance. We may cancel or limit an order if an item is unavailable, information is inaccurate, or a transaction appears unauthorized.",
      "The prices, taxes, shipping charges, and payment methods shown during checkout apply to your order. Any applicable refund will be issued to the original payment method unless the law requires otherwise.",
    ],
  },
  {
    id: "shipping",
    title: "Shipping and delivery",
    paragraphs: [
      "Delivery estimates are provided for guidance and may change due to carrier delays, weather, or other circumstances outside our control. Please make sure your shipping details are complete and correct when placing an order.",
      "Where permitted by law, responsibility for an order transfers to you when it is delivered to the address provided at checkout.",
    ],
  },
  {
    id: "returns",
    title: "Returns and refunds",
    paragraphs: [
      "Return eligibility, time limits, and refund details may vary by product and location. Please review the return information provided with your order or contact our support team before sending an item back.",
      "Nothing in these terms limits any consumer rights that cannot be excluded under applicable law.",
    ],
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    paragraphs: [
      "Use the website lawfully and do not interfere with its operation, attempt to gain unauthorized access, introduce malicious code, or use another person’s account or payment details without permission.",
      "We may restrict access to the website if we reasonably believe these terms have been violated.",
    ],
  },
  {
    id: "intellectual-property",
    title: "Content and intellectual property",
    paragraphs: [
      "The website and its content—including text, graphics, logos, and product images—belong to Nova Cart or its content providers and are protected by applicable intellectual-property laws.",
      "You may use the website for personal, non-commercial shopping. You may not reproduce or distribute website content without prior permission, except where the law allows.",
    ],
  },
  {
    id: "liability",
    title: "Disclaimers and liability",
    paragraphs: [
      "The website is provided on an “as available” basis. To the extent allowed by law, Nova Cart does not guarantee uninterrupted or error-free access.",
      "Nothing in these terms excludes or limits liability where doing so would be unlawful. Otherwise, any liability is limited to the extent permitted by applicable law.",
    ],
  },
  {
    id: "changes",
    title: "Changes and contact",
    paragraphs: [
      "We may update these terms from time to time. The revised version will be posted on this page with an updated date. Your continued use of the website after a change means you accept the revised terms.",
      "Questions about these terms? Please reach out through our contact page.",
    ],
  },
];

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <NavBar />
      <section className="mx-auto max-w-5xl px-4 pb-10 pt-12 sm:px-6 sm:pt-20">
        <p className="text-xs font-medium uppercase tracking-widest text-slate-500">
          Legal
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
          Terms of Service
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
          Please read these terms before using our store. They explain the
          basics of shopping with Nova Cart and what you can expect from us.
        </p>
        <p className="mt-4 text-xs text-slate-500">
          Last updated{" "}
          <time dateTime="2026-12-05" className="text-slate-700">
            December 5, 2026
          </time>
        </p>
      </section>

      {/* Content */}
      <div className="mx-auto grid max-w-5xl gap-8 border-t border-slate-200 px-4 py-10 sm:px-6 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-12">
        {/* Sticky Table of Contents */}
        <aside className="h-fit lg:sticky lg:top-8">
          <p className="text-xs font-medium uppercase tracking-widest text-slate-500">
            On this page
          </p>
          <nav aria-label="Terms sections" className="mt-4">
            <ol className="space-y-2 border-l border-slate-200 pl-4">
              {termsSections.map((section, index) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="block text-sm text-slate-600 transition hover:text-emerald-700"
                  >
                    <span className="mr-2 font-mono text-xs text-slate-400">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="mt-8 border-t border-slate-200 pt-5">
            <p className="text-xs text-slate-600">
              Need a hand?{" "}
              <Link
                href="/contact"
                className="font-medium text-slate-800 underline decoration-slate-300 underline-offset-4 transition hover:text-emerald-700 hover:decoration-emerald-700"
              >
                Contact support
              </Link>
            </p>
          </div>
        </aside>

        {/* Sections */}
        <article className="min-w-0">
          <div className="mb-10 rounded-lg border border-slate-200 bg-white px-4 py-3.5">
            <p className="text-xs leading-relaxed text-slate-600">
              <span className="font-semibold text-slate-900">
                Store owner note:
              </span>{" "}
              This sample terms content is a starting point for the storefront.
              Review it for your business and applicable laws before publishing.
            </p>
          </div>

          <div className="divide-y divide-slate-200">
            {termsSections.map((section, index) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-8 py-8 first:pt-0 last:pb-0"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs text-emerald-700">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 className="text-lg font-semibold text-slate-900">
                    {section.title}
                  </h2>
                </div>
                <div className="mt-3 space-y-3 pl-7 text-sm leading-relaxed text-slate-600">
                  {section.paragraphs.map((paragraph, pIndex) => (
                    <p key={pIndex}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </article>
      </div>
    </main>
  );
}

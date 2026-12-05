import NavBar from "@/components/NavBar";

export default function Loading() {
  return (
    <main className="min-h-screen bg-slate-50">
      <NavBar />
      <p className="mx-auto max-w-6xl px-4 py-6 text-slate-600">
        Loading categories...
      </p>
    </main>
  );
}


import { useRouter } from "next/navigation";

function PreviousPageButton() {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => router.back()}
      className="mb-6 rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-emerald-700 hover:text-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:ring-offset-2"
    >
      Go Back
    </button>
  );
}

export default PreviousPageButton;
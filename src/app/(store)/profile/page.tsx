"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type UserDetails = {
  name: string;
  email: string;
};

type ProfileResponse = {
  success: boolean;
  message?: string;
  user?: UserDetails;
};

export default function ProfilePage() {
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [userDetails, setUserDetails] = useState<UserDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function getProfileDetails() {
      try {
        const response = await fetch("/api/profile", { cache: "no-store" });
        const data: ProfileResponse = await response.json();

        if (!response.ok || !data.success || !data.user) {
          setErrorMessage(data.message || "Unable to load your profile.");
        } else {
          setUserDetails(data.user);
        }
      } catch {
        setErrorMessage("Unable to load your profile. Please try again.");
      } finally {
        setIsLoading(false);
      }
    }

    getProfileDetails();
  }, []);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    setErrorMessage("");

    try {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
      });

      if (!response.ok) {
        setErrorMessage("Logout failed. Please try again.");
        return;
      }

      router.replace("/login");
      router.refresh();
    } catch {
      setErrorMessage("Unable to log out. Please try again.");
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 p-6">
      <section className="mx-auto max-w-lg rounded-lg border border-slate-200 bg-white p-6">
        <h1 className="text-2xl font-bold text-slate-900">My Profile</h1>
        <p className="mb-6 mt-1 text-sm text-slate-600">Your account details</p>

        <div className="space-y-4">
          {isLoading ? (
            <p className="text-sm text-slate-600" role="status">
              Loading your account details...
            </p>
          ) : userDetails ? (
            <>
              <div>
                <p className="text-sm text-slate-500">Full Name</p>
                <p className="font-medium text-slate-900">{userDetails.name}</p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Email Address</p>
                <p className="font-medium text-slate-900">{userDetails.email}</p>
              </div>
            </>
          ) : null}

          {errorMessage && (
            <p className="text-sm text-red-600" role="alert">
              {errorMessage}
            </p>
          )}

          <button
            type="button"
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="w-full rounded-md bg-emerald-700 px-4 py-3 font-medium text-white hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoggingOut ? "Logging out..." : "Logout"}
          </button>
        </div>
      </section>
    </main>
  );
}

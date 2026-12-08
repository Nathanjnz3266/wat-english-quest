"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LogoutButton() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function logout() {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const supabase = createClient();
      const { error: signOutError } = await supabase.auth.signOut();
      if (signOutError) throw signOutError;

      router.replace("/");
      router.refresh();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not log out. Please try again.");
      setBusy(false);
    }
  }

  return (
    <div className="logout-control">
      <button type="button" className="logout-button" onClick={logout} disabled={busy}>
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none">
          <path d="M10 17l5-5-5-5M15 12H3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
        <span>{busy ? "Signing out…" : "Log out"}</span>
      </button>
      {error && <span className="logout-error" role="alert">{error}</span>}
    </div>
  );
}

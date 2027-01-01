"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { getApiUrl, getSupabaseBrowser } from "@/lib/supabase";

export default function SaveBookButton({ bookId }: { bookId: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  async function save() {
    setBusy(true); setMessage("");
    try {
      const supabase = getSupabaseBrowser();
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) { router.push("/sign-in"); return; }
      const response = await fetch(`${getApiUrl()}/library`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${session.access_token}` },
        body: JSON.stringify({ book_id: bookId }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error?.message || "The book could not be saved.");
      setMessage(result.data?.already_saved ? "Already in your library." : "Saved to your library.");
    } catch (e) { setMessage(e instanceof Error ? e.message : "Please try again."); }
    finally { setBusy(false); }
  }
  return <div className="save-book-action"><button className="primary-button" onClick={save} disabled={busy}>{busy ? "Saving…" : "Save to my library"} <span>＋</span></button>{message && <p role="status">{message}</p>}</div>;
}

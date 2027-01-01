"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getSupabaseBrowser } from "@/lib/supabase";

export default function AuthCallbackPage() {
  const router = useRouter();
  const [message, setMessage] = useState("Confirming your email address…");
  useEffect(() => {
    let active = true;
    async function complete() {
      try {
        const supabase = getSupabaseBrowser();
        const url = new URL(window.location.href);
        const code = url.searchParams.get("code");
        if (code) {
          const { error } = await supabase.auth.exchangeCodeForSession(code);
          if (error) throw error;
        } else {
          const { data: { session } } = await supabase.auth.getSession();
          if (!session) throw new Error("This confirmation link is invalid or has expired.");
        }
        if (active) router.replace("/account");
      } catch (e) {
        if (active) setMessage(e instanceof Error ? e.message : "We could not confirm your account.");
      }
    }
    complete();
    return () => { active = false; };
  }, [router]);
  return <main className="auth-page"><section className="auth-card"><div className="brand"><span className="brand-mark">b.</span><span>bilow</span></div><h1>One moment.</h1><p className="auth-subtitle" role="status">{message}</p><a className="text-button" href="/sign-in">Return to sign in →</a></section></main>;
}

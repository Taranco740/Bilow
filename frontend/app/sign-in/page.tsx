"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getSupabaseBrowser } from "@/lib/supabase";

export default function SignInPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true); setError(""); setMessage("");
    try {
      const supabase = getSupabaseBrowser();
      if (mode === "signup") {
        const { data, error: authError } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { display_name: name.trim(), preferred_language: "en" }, emailRedirectTo: `${window.location.origin}/auth/callback` },
        });
        if (authError) throw authError;
        if (data.session) router.push("/account");
        else setMessage("Your account has been created. Check your email to confirm your address, then sign in.");
      } else {
        const { error: authError } = await supabase.auth.signInWithPassword({ email, password });
        if (authError) throw authError;
        router.push("/account");
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong. Please try again.");
    } finally { setBusy(false); }
  }

  return (
    <main className="auth-page">
      <Link href="/" className="brand auth-brand"><span className="brand-mark">b.</span><span>bilow</span></Link>
      <section className="auth-card">
        <div className="eyebrow">YOUR LEARNING SPACE</div>
        <h1>{mode === "signin" ? "Welcome back." : "Begin with Bilow."}</h1>
        <p className="auth-subtitle">{mode === "signin" ? "Sign in to return to your books and progress." : "Create an account and make learning your own."}</p>
        <div className="auth-tabs"><button className={mode === "signin" ? "active" : ""} onClick={() => {setMode("signin");setError("");setMessage("");}}>Sign in</button><button className={mode === "signup" ? "active" : ""} onClick={() => {setMode("signup");setError("");setMessage("");}}>Create account</button></div>
        <form onSubmit={handleSubmit} className="auth-form">
          {mode === "signup" && <label>Your name<input autoComplete="name" value={name} onChange={e=>setName(e.target.value)} required maxLength={80} placeholder="Your name" /></label>}
          <label>Email address<input type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} required placeholder="you@example.com" /></label>
          <label>Password<input type="password" autoComplete={mode === "signin" ? "current-password" : "new-password"} value={password} onChange={e=>setPassword(e.target.value)} required minLength={8} placeholder="At least 8 characters" /></label>
          {error && <p className="form-error" role="alert">{error}</p>}
          {message && <p className="form-success" role="status">{message}</p>}
          <button className="primary-button auth-submit" type="submit" disabled={busy}>{busy ? "Please wait…" : mode === "signin" ? "Sign in to Bilow" : "Create your account"} <span>↗</span></button>
        </form>
        <p className="auth-footnote">By continuing, you agree to use Bilow respectfully and keep your account secure.</p>
      </section>
    </main>
  );
}

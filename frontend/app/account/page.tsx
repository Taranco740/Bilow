"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getApiUrl, getSupabaseBrowser } from "@/lib/supabase";

type Profile = { display_name: string | null; preferred_language: string };
type LibraryItem = { added_at: string; books: { id: string; title: string; slug: string; description: string | null; cover_image_path: string | null } | null };

export default function AccountPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [profile, setProfile] = useState<Profile | null>(null);
  const [library, setLibrary] = useState<LibraryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const supabase = getSupabaseBrowser();
        const { data: { session } } = await supabase.auth.getSession();
        if (!session) { router.replace("/sign-in"); return; }
        if (!active) return;
        setEmail(session.user.email || "");
        const headers = { Authorization: `Bearer ${session.access_token}` };
        const [meResponse, libraryResponse] = await Promise.all([
          fetch(`${getApiUrl()}/me`, { headers, cache: "no-store" }),
          fetch(`${getApiUrl()}/library`, { headers, cache: "no-store" }),
        ]);
        if (!meResponse.ok || !libraryResponse.ok) throw new Error("We couldn't load your account data. Check the Bilow API connection.");
        const [me, saved] = await Promise.all([meResponse.json(), libraryResponse.json()]);
        if (!active) return;
        setProfile(me.data.profile);
        setLibrary(saved.data || []);
      } catch (e) { if (active) setError(e instanceof Error ? e.message : "Unable to load your account."); }
      finally { if (active) setLoading(false); }
    }
    load();
    return () => { active = false; };
  }, [router]);

  async function signOut() {
    await getSupabaseBrowser().auth.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <main className="account-page">
      <header className="topbar"><Link href="/" className="brand"><span className="brand-mark">b.</span><span>bilow</span></Link><nav className="nav-actions"><Link href="/#library" className="sign-in">Explore library</Link><button className="sign-out" onClick={signOut}>Sign out</button></nav></header>
      <section className="account-content">
        <div className="eyebrow">YOUR PERSONAL SPACE</div>
        <h1>Hello{profile?.display_name ? `, ${profile.display_name}` : ""}.</h1>
        <p className="account-email">{email}</p>
        {loading && <p className="account-message">Loading your reading space…</p>}
        {error && <p className="form-error">{error}</p>}
        {!loading && !error && <>
          <div className="account-stats"><div><strong>{library.length}</strong><span>Saved books</span></div><div><strong>—</strong><span>Reading progress</span></div><div><strong>{profile?.preferred_language === "so" ? "Somali" : "English"}</strong><span>Preferred language</span></div></div>
          <div className="account-section-heading"><div><div className="eyebrow">YOUR COLLECTION</div><h2>Your library</h2></div><Link href="/#library" className="section-link">Discover books ↗</Link></div>
          {library.length === 0 ? <div className="empty-library"><div className="empty-icon">b.</div><h3>Your reading shelf is waiting.</h3><p>When you save a book from the Bilow library, it will appear here.</p><Link href="/#library" className="primary-button">Explore the library <span>↗</span></Link></div> :
            <div className="saved-book-grid">{library.map((item) => item.books && <article className="saved-book" key={item.books.id}><div className="saved-book-cover">BILOW<br/><strong>{item.books.title.slice(0,1)}</strong></div><div><h3>{item.books.title}</h3><p>{item.books.description || "Saved to your personal library."}</p><Link href={`/books/${item.books.slug}`}>Open book →</Link></div></article>)}</div>}
        </>}
      </section>
    </main>
  );
}

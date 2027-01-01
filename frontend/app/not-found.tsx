import Link from "next/link";

export default function NotFound() {
  return <main className="not-found"><span className="brand-mark">b.</span><div className="eyebrow">PAGE NOT FOUND</div><h1>This page is still a blank page.</h1><p>The page you're looking for may have moved or isn't available yet.</p><Link href="/" className="primary-button">Return to Bilow <span>↗</span></Link></main>;
}

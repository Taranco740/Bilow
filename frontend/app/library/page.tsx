type Book = { id:string; title:string; slug:string; description:string|null; language:string; authors?:{name:string}|null; categories?:{name:string}|null };
async function getBooks():Promise<Book[]> {
  const base=process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/,"");
  if(!base)return [];
  try { const r=await fetch(`${base}/books?limit=50`,{cache:"no-store"}); if(!r.ok)return []; const j=await r.json(); return j.data??[]; } catch{return [];}
}
export default async function LibraryPage(){
 const books=await getBooks();
 return <main className="listing-page"><header className="topbar"><a className="brand" href="/"><span className="brand-mark">b.</span><span>bilow</span></a><nav className="nav-actions"><a className="sign-in" href="/account">My library</a><a className="get-started" href="/sign-in">Sign in</a></nav></header><section className="listing-content"><div className="eyebrow">THE BILOW LIBRARY</div><h1>Books for a <em>curious mind.</em></h1><p className="listing-intro">Explore thoughtful reading selected to help you learn, reflect, and grow.</p>{books.length?<div className="book-grid">{books.map((book,i)=><article className="book-card" key={book.id}><a href={`/books/${book.slug}`}><div className={`cover cover-${["sand","sage","ink"][i%3]}`}><span className="cover-index">BILOW / {String(i+1).padStart(2,"0")}</span><strong>{book.title.slice(0,20).toUpperCase()}</strong><span className="cover-lines"/><span className="cover-bottom">{book.language.toUpperCase()} EDITION</span></div><div className="book-meta"><span>{book.categories?.name||"BILOW LIBRARY"}</span><span>↗</span></div><h3>{book.title}</h3><p>{book.authors?.name||"Bilow Library"}</p></a></article>)}</div>:<div className="catalog-empty"><h3>Our first books are on their way.</h3><p>Published books will appear here automatically.</p></div>}</section></main>;
}

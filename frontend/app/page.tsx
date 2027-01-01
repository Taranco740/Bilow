const books = [
  { title: "The Art of Thinking Clearly", author: "Rolf Dobelli", tag: "Critical thinking", color: "sand", initials: "THINK" },
  { title: "Atomic Habits", author: "James Clear", tag: "Personal growth", color: "sage", initials: "HABITS" },
  { title: "The Psychology of Money", author: "Morgan Housel", tag: "Finance", color: "ink", initials: "MONEY" },
];

const blueprints = [
  { number: "01", title: "Build a learning habit", detail: "A practical 7-lesson path to learn consistently.", time: "35 min", level: "Beginner" },
  { number: "02", title: "Think more clearly", detail: "Recognise mental models and make better decisions.", time: "45 min", level: "Intermediate" },
  { number: "03", title: "Understand personal finance", detail: "The foundations of saving, spending, and investing.", time: "50 min", level: "Beginner" },
];

export default function HomePage() {
  return (
    <main>
      <header className="topbar">
        <a className="brand" href="/" aria-label="Bilow home"><span className="brand-mark">b.</span><span>bilow</span></a>
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#library">Library</a><a href="#blueprints">Blueprints</a><a href="#about">Our approach</a>
        </nav>
        <div className="nav-actions"><button className="language-button" type="button">EN <span>⌄</span></button><a className="sign-in" href="/sign-in">Sign in</a><a className="get-started" href="#library">Explore Bilow <span>↗</span></a></div>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> A better way to keep learning</div>
          <h1>Make room for<br /><em>better thinking.</em></h1>
          <p className="hero-text">Discover meaningful books. Follow clear learning paths. Keep the ideas that move you forward.</p>
          <div className="hero-actions"><a className="primary-button" href="#library">Explore the library <span>↗</span></a><a className="text-button" href="#blueprints">Discover blueprints <span>→</span></a></div>
          <div className="hero-note"><span className="note-avatars"><i>ب</i><i>ع</i><i>م</i></span><span>Read at your pace. Learn for life.</span></div>
        </div>
        <div className="hero-art" aria-label="Illustration of a reading space">
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
          <div className="sun-disc" />
          <div className="book-stack"><div className="book book-back"><span>THE QUIET<br />POWER OF IDEAS</span></div><div className="book book-middle"><span>NOTES FOR<br />A CLEARER MIND</span></div><div className="book book-front"><small>BILOW EDITION</small><strong>THE<br />THOUGHTFUL<br />READER</strong><span>READ · REFLECT · GROW</span></div></div>
          <div className="floating-label label-top">01 <span>READ</span></div><div className="floating-label label-bottom">02 <span>UNDERSTAND</span></div>
          <div className="art-caption">A little progress,<br />every day.</div>
        </div>
      </section>

      <section className="value-strip" id="about"><div><span>01</span><strong>Read with purpose</strong><small>Books worth your time.</small></div><div><span>02</span><strong>Learn in steps</strong><small>Ideas made practical.</small></div><div><span>03</span><strong>Keep your progress</strong><small>Your learning, in one place.</small></div></section>

      <section className="section library-section" id="library">
        <div className="section-heading"><div><div className="eyebrow">THE BILOW LIBRARY</div><h2>Find your next <em>good read.</em></h2></div><a className="section-link" href="/library">View all books <span>↗</span></a></div>
        {books.length ? <div className="book-grid">{books.map((book, index) => <article className="book-card" key={book.id}><a href={`/books/${book.slug}`}><div className={`cover cover-${["sand","sage","ink"][index % 3]}`}><span className="cover-index">BILOW / {String(index + 1).padStart(2,"0")}</span><strong>{book.title.slice(0,18).toUpperCase()}</strong><span className="cover-lines" /><span className="cover-bottom">{book.language.toUpperCase()} EDITION</span></div><div className="book-meta"><span>{book.categories?.name || "BILOW LIBRARY"}</span><span>↗</span></div><h3>{book.title}</h3><p>{book.authors?.name || "Bilow Library"}</p></a></article>)}</div> : <div className="catalog-empty"><h3>The library is growing.</h3><p>New reading selections will appear here as they are published.</p></div>}
      </section>

      <section className="blueprint-section" id="blueprints">
        <div className="blueprint-intro"><div className="eyebrow">BILOW BLUEPRINT</div><h2>Turn curiosity<br />into <em>understanding.</em></h2><p>Short, structured learning journeys that help you move from “I’m interested” to “I understand”.</p><a className="light-button" href="/blueprints">Explore all blueprints <span>↗</span></a></div>
        <div className="blueprint-list">{blueprints.length ? blueprints.map((item, index) => <a className="blueprint-row" href={`/blueprints/${item.slug}`} key={item.id}><span className="blueprint-number">{String(index + 1).padStart(2,"0")}</span><div className="blueprint-info"><h3>{item.title}</h3><p>{item.summary || "A guided learning journey from Bilow."}</p><div className="blueprint-tags"><span>{item.difficulty}</span><span>{item.estimated_read_minutes ? `${item.estimated_read_minutes} min` : "Self-paced"}</span></div></div><span className="blueprint-arrow">↗</span></a>) : <p className="blueprint-empty">Guided learning journeys will be published here soon.</p>}</div>
      </section>

      <section className="closing"><div className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</div><h2>Small steps.<br /><em>Lasting understanding.</em></h2><a className="primary-button" href="#library">Start exploring <span>↗</span></a></section>
      <footer className="footer"><a className="brand" href="/"><span className="brand-mark">b.</span><span>bilow</span></a><span>Read deeply. Understand better.</span><span>© 2027 Bilow</span></footer>
    </main>
  );
}

import Link from "next/link";

const pillars = [
  { n: "01", title: "Research that moves knowledge forward", copy: "A national home for historical inquiry, rigorous scholarship and the exchange of ideas.", href: "/publications", action: "Explore scholarship" },
  { n: "02", title: "History in the classroom and beyond", copy: "Supporting educators, students and institutions in keeping the study of history alive.", href: "/about", action: "Our purpose" },
  { n: "03", title: "A wider public conversation", copy: "Bringing historical knowledge into public life through conferences, lectures and dialogue.", href: "/events", action: "Find our gatherings" },
];

const stories = [
  { date: "18 JUN 2024", kind: "METHODOLOGY", title: "The Society's third History Methodology Workshop", copy: "A gathering of scholars and members focused on the methods, sources and practice of historical research.", href: "/news" },
  { date: "17 MAY 2024", kind: "PUBLIC LECTURE", title: "The President delivers the Ortom @63 lecture", copy: "A public lecture in Makurdi, part of a programme reflecting on public life and historical memory.", href: "/news" },
  { date: "27 JAN 2024", kind: "SOCIETY LIFE", title: "The Council convenes for its first quarterly meeting", copy: "A report from the Society's 2024 Council activities, preserved in the news archive.", href: "/news" },
];

export default function Home() {
  return <main className="editorial-home">
    <section className="masthead-hero">
      <div className="masthead-image" role="img" aria-label="A quiet library of books and historical collections" />
      <div className="masthead-overlay" />
      <div className="wrap masthead-content">
        <div className="masthead-kicker"><span className="kicker-rule" /> THE HISTORICAL SOCIETY OF NIGERIA <span className="kicker-year">EST. 1955</span></div>
        <div className="masthead-title-wrap">
          <p className="masthead-pretitle">THE STUDY OF OUR PAST IS THE WORK OF OUR PRESENT.</p>
          <h1>History is<br/><em>never finished.</em></h1>
          <p className="masthead-deck">We bring together the people, scholarship and institutions shaping how Nigeria understands its past — and how that knowledge informs its future.</p>
          <div className="masthead-actions">
            <Link className="editorial-button" href="/about">Discover the Society <span>↗</span></Link>
            <Link className="masthead-secondary" href="/membership">Become a member <span>→</span></Link>
          </div>
        </div>
        <div className="masthead-bottom"><span>IBADAN, NIGERIA</span><span className="masthead-bottom-center">SCHOLARSHIP · MEMORY · PUBLIC LIFE</span><span>1955 — PRESENT</span></div>
      </div>
      <div className="hero-vertical-label">A NATIONAL COMMUNITY OF HISTORIANS</div>
    </section>

    <section className="manifesto-section">
      <div className="wrap manifesto-grid">
        <div className="section-marker"><span>01 / THE SOCIETY</span><i /></div>
        <div className="manifesto-copy">
          <p className="manifesto-lead">A country cannot fully understand where it is going without asking <em>where it has been.</em></p>
          <div className="manifesto-detail">
            <p>Founded in 1955 at the University College Ibadan, the Historical Society of Nigeria is a national scholarly community dedicated to the research, teaching, publication and public understanding of Nigerian history.</p>
            <Link href="/about" className="underlined-link">The story of the Society <span>↗</span></Link>
          </div>
        </div>
      </div>
      <div className="manifesto-stamp" aria-hidden="true">HSN<br/><small>1955</small></div>
    </section>

    <section className="numbers-strip">
      <div className="wrap numbers-grid">
        <div><strong>1955</strong><span>THE SOCIETY WAS FOUNDED</span></div>
        <div><strong>1956</strong><span>JOURNAL PUBLICATION BEGAN</span></div>
        <div><strong>01</strong><span>NATIONAL SCHOLARLY COMMUNITY</span></div>
        <div className="numbers-note">A living institution.<br/><em>An ongoing conversation.</em></div>
      </div>
    </section>

    <section className="work-section">
      <div className="wrap">
        <div className="work-heading">
          <div><div className="section-marker"><span>02 / WHAT WE DO</span><i /></div><h2>Ideas deserve<br/><em>institutions.</em></h2></div>
          <p>Our work is to make historical knowledge possible, rigorous, accessible and consequential — across generations and across Nigeria.</p>
        </div>
        <div className="work-grid">
          {pillars.map((item) => <article className="work-card" key={item.n}>
            <div className="work-card-top"><span>{item.n}</span><span className="work-card-arrow">↗</span></div>
            <h3>{item.title}</h3><p>{item.copy}</p>
            <Link href={item.href}>{item.action}<span>↗</span></Link>
          </article>)}
        </div>
      </div>
    </section>

    <section className="library-feature">
      <div className="library-photo" role="img" aria-label="Books and shelves in a historic library" />
      <div className="library-copy">
        <div className="section-marker section-marker-light"><span>03 / THE KNOWLEDGE ARCHIVE</span><i /></div>
        <p className="library-overline">READ. QUESTION. REMEMBER.</p>
        <h2>Knowledge is<br/>our <em>inheritance.</em></h2>
        <p className="library-description">Explore the Society's publications, journal archive, books and resources — a record of scholarship and debate that continues to shape the study of Nigeria and Africa.</p>
        <div className="library-links">
          <Link href="/journals">Journal archive <span>↗</span></Link>
          <Link href="/books">Books & publications <span>↗</span></Link>
          <Link href="/downloads">Research resources <span>↗</span></Link>
        </div>
        <div className="library-footnote"><span>THE JOURNAL OF THE HISTORICAL SOCIETY OF NIGERIA</span><span>ISSN 0018-2540</span></div>
      </div>
    </section>

    <section className="timeline-section">
      <div className="wrap timeline-layout">
        <div className="timeline-intro">
          <div className="section-marker"><span>04 / OUR HISTORY</span><i /></div>
          <h2>Rooted in 1955.<br/><em>Still becoming.</em></h2>
          <p>For generations, the Society has helped create space for historical scholarship, professional exchange and public engagement.</p>
          <Link href="/about" className="underlined-link">Explore our history <span>↗</span></Link>
        </div>
        <div className="timeline-record">
          <article><span className="timeline-date">1955</span><div><b>A society is founded</b><p>The Historical Society of Nigeria is established at the University College Ibadan.</p></div></article>
          <article><span className="timeline-date">1956</span><div><b>A journal begins</b><p>The Journal of the Historical Society of Nigeria begins publication.</p></div></article>
          <article><span className="timeline-date">TODAY</span><div><b>The work continues</b><p>Research, teaching, publication and public dialogue remain central to the Society's mission.</p></div></article>
        </div>
      </div>
    </section>

    <section className="dispatch-section">
      <div className="wrap">
        <div className="dispatch-heading">
          <div><div className="section-marker"><span>05 / SOCIETY DISPATCHES</span><i /></div><h2>News, ideas<br/><em>and encounters.</em></h2></div>
          <Link href="/news" className="underlined-link">Visit the news archive <span>↗</span></Link>
        </div>
        <div className="dispatch-list">
          {stories.map((story, i) => <article className="dispatch-row" key={story.title}>
            <div className="dispatch-index">0{i + 1}</div>
            <div className="dispatch-meta"><span>{story.date}</span><small>{story.kind}</small></div>
            <div className="dispatch-story"><h3>{story.title}</h3><p>{story.copy}</p></div>
            <Link href={story.href} className="dispatch-open" aria-label={`Read ${story.title}`}>↗</Link>
          </article>)}
        </div>
        <p className="archive-caveat">Archive entries shown are historical records, not announcements of upcoming events.</p>
      </div>
    </section>

    <section className="membership-banner">
      <div className="membership-texture" aria-hidden="true" />
      <div className="wrap membership-banner-inner">
        <div><div className="section-marker section-marker-light"><span>06 / JOIN THE CONVERSATION</span><i /></div><h2>History belongs<br/>to <em>all of us.</em></h2></div>
        <div className="membership-invite"><p>Join a national community of historians, educators, researchers and students committed to the serious study of our shared past.</p><Link className="editorial-button editorial-button-light" href="/membership">Explore membership <span>↗</span></Link></div>
      </div>
    </section>

    <section className="directory-section">
      <div className="wrap directory-grid">
        <Link href="/council"><span>01 — GOVERNANCE</span><b>Meet the Council</b><i>↗</i></Link>
        <Link href="/events"><span>02 — GATHERINGS</span><b>Conferences & events</b><i>↗</i></Link>
        <Link href="/publications"><span>03 — SCHOLARSHIP</span><b>Research & publications</b><i>↗</i></Link>
        <Link href="/contact"><span>04 — CONNECT</span><b>Contact the Society</b><i>↗</i></Link>
      </div>
    </section>
  </main>;
}

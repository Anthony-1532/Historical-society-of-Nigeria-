import Link from "next/link";

const pillars = [
  { number: "01", title: "Research & scholarship", copy: "Supporting rigorous historical research, publication and the exchange of ideas.", href: "/publications", link: "Explore publications" },
  { number: "02", title: "Teaching & learning", copy: "Strengthening the place of history in education and nurturing future historians.", href: "/about", link: "Our purpose" },
  { number: "03", title: "Public engagement", copy: "Building historical consciousness through dialogue, conferences and shared memory.", href: "/events", link: "Discover events" },
];

const archive = [
  { date: "18 JUN 2024", type: "Workshop", title: "HSN organises its 3rd History Methodology Workshop", copy: "A gathering for members from across Nigeria's geopolitical zones, hosted at the Nigerian Army Resource Centre, Abuja.", href: "/news" },
  { date: "17 MAY 2024", type: "Public lecture", title: "The Society's President delivers the Ortom @63 lecture", copy: "A public lecture in Makurdi as part of the 63rd birthday programme of former Benue State governor Samuel Ortom.", href: "/news" },
  { date: "27 JAN 2024", type: "Society news", title: "Buratai attends the Society's Council meeting", copy: "A report from the first quarterly Council meeting of the year.", href: "/news" },
];

export default function Home() {
  return <main>
    <section className="home-hero">
      <div className="home-hero-photo" aria-hidden="true" />
      <div className="home-hero-shade" aria-hidden="true" />
      <div className="wrap home-hero-inner">
        <div className="hero-copy">
          <div className="eyebrow light-eyebrow"><span /> THE HISTORICAL SOCIETY OF NIGERIA</div>
          <h1>Our past is a<br/><em>living discipline.</em></h1>
          <p className="hero-intro">Advancing historical scholarship, strengthening the teaching of history and preserving the knowledge that helps us understand Nigeria.</p>
          <div className="hero-actions">
            <Link className="button button-gold" href="/about">Discover the Society <span>↗</span></Link>
            <Link className="hero-text-link" href="/membership">Become a member <span>→</span></Link>
          </div>
        </div>
        <div className="hero-caption">
          <span>ESTABLISHED 1955</span>
          <span>UNIVERSITY COLLEGE IBADAN</span>
        </div>
      </div>
      <div className="hero-side-note">SCHOLARSHIP · MEMORY · PUBLIC LIFE</div>
    </section>

    <section className="intro-band">
      <div className="wrap intro-grid">
        <div className="section-index"><span>01</span><i /> WHO WE ARE</div>
        <div className="intro-main">
          <p className="display-copy">A national community committed to the serious study of <em>Nigerian history.</em></p>
          <div className="intro-bottom">
            <p>Established in 1955 at the University College Ibadan, the Historical Society of Nigeria brings together historians, educators, students and institutions to promote historical research, teaching, publication and public understanding.</p>
            <Link className="text-link" href="/about">The Society's story <span>↗</span></Link>
          </div>
        </div>
      </div>
    </section>

    <section className="pillars-section">
      <div className="wrap">
        <div className="section-heading">
          <div><div className="eyebrow dark-eyebrow">OUR WORK</div><h2>History matters.<br/><em>So does the work.</em></h2></div>
          <p>We create the conditions for historical knowledge to be researched, debated, taught and shared.</p>
        </div>
        <div className="pillar-grid">
          {pillars.map((item) => <article className="pillar-card" key={item.number}>
            <div className="pillar-top"><span>{item.number}</span><span className="pillar-arrow">↗</span></div>
            <h3>{item.title}</h3><p>{item.copy}</p>
            <Link href={item.href}>{item.link} <span>→</span></Link>
          </article>)}
        </div>
      </div>
    </section>

    <section className="history-feature">
      <div className="history-image" role="img" aria-label="Historic library shelves and archival collections" />
      <div className="history-panel">
        <div className="eyebrow light-eyebrow"><span /> OUR FOUNDATIONS</div>
        <div className="history-year">1955</div>
        <h2>Rooted in a tradition<br/>of <em>historical inquiry.</em></h2>
        <p>Founded at the University College Ibadan, the Society emerged from a conviction that the study of Nigeria's past belongs at the centre of education, research and national life.</p>
        <Link className="text-link text-link-light" href="/about">Read about our history <span>↗</span></Link>
      </div>
    </section>

    <section className="archive-section">
      <div className="wrap">
        <div className="archive-heading">
          <div><div className="eyebrow dark-eyebrow">FROM THE ARCHIVE</div><h2>Society news &<br/><em>recent activity.</em></h2></div>
          <Link className="text-link" href="/news">View the news archive <span>↗</span></Link>
        </div>
        <div className="news-list">
          {archive.map((item, index) => <article className="news-row" key={item.title}>
            <div className="news-date">{item.date}<span>{item.type}</span></div>
            <div className="news-content"><span className="news-number">0{index + 1}</span><div><h3>{item.title}</h3><p>{item.copy}</p></div></div>
            <Link className="news-open" href={item.href} aria-label={`Read ${item.title}`}>↗</Link>
          </article>)}
        </div>
      </div>
    </section>

    <section className="membership-cta">
      <div className="wrap membership-cta-inner">
        <div><div className="eyebrow light-eyebrow"><span /> JOIN THE SOCIETY</div><h2>Be part of the<br/><em>historical conversation.</em></h2></div>
        <div className="membership-cta-copy"><p>Connect with a national community of historians, researchers, teachers and students committed to the study of history.</p><Link className="button button-gold" href="/membership">Explore membership <span>↗</span></Link></div>
      </div>
    </section>

    <section className="quick-links">
      <div className="wrap quick-grid">
        <Link href="/council"><span>GOVERNANCE</span><b>Meet the Council</b><i>↗</i></Link>
        <Link href="/publications"><span>RESEARCH</span><b>Explore publications</b><i>↗</i></Link>
        <Link href="/events"><span>GATHERINGS</span><b>Events & conferences</b><i>↗</i></Link>
        <Link href="/contact"><span>GET IN TOUCH</span><b>Contact the Society</b><i>↗</i></Link>
      </div>
    </section>
  </main>;
}

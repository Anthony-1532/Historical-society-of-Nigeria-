import type { Metadata } from "next";
import Link from "next/link";
import { EnquiryForm } from "@/components/enquiry-form";
import { MembershipApplicationForm } from "@/components/membership-application-form";
import { EventList } from "@/components/event-list";

const legacy = "https://www.historicalsocietynigeria.org.ng";
const council = [
  ["Professor Samuel O. Aghalino, FHSN", "President"],
  ["Professor Patrick I. Ukase", "General Secretary"],
  ["Professor Zara Kwaghe, FHSN", "Vice-President · North Central"],
  ["Professor Gaius Jatau", "Vice-President · North West"],
  ["Isaac Ediba", "Vice-President · North East"],
  ["Fidelis Egbe", "Vice-President · South West"],
  ["Dr. Nwachukwu Obiakor", "Vice-President · South East"],
  ["David Imbua", "Vice-President · South South"],
  ["Jimam Lar", "Council Representative · North Central"],
  ["Professor Attahiru Sifawa, FHSN", "Council Representative · North West"],
  ["Obeya N. Bernard", "Council Representative · North East"],
  ["Bashir Animashaun, FHSN", "Council Representative · South West"],
  ["Position not named on source website", "Council Representative · South East"],
  ["Professor Grace N. M. Brown", "Council Representative · South South"],
  ["Ayodele Abolurunde", "Treasurer"],
  ["Obar Irom", "Deputy General Secretary"],
  ["Evelyn Onwaniban", "Business Manager"],
  ["Sunday Abraham Ogunode", "Public Relations Officer"],
  ["Professor Yakubu Ochefu, FHSN", "Ex-Officio Member"],
  ["Professor Olayemi Akinwumi", "Ex-Officio Member"],
  ["Professor C. B. N. Ogbogbo, FHSN", "Ex-Officio Member"],
  ["Professor Okpeh O. Okpeh, FHSN", "Ex-Officio Member"],
  ["Boniface I. Orji", "Web Manager"],
];
const news: [string, string, string, string | null][] = [
  ["HSN Organize 3rd Methodology Workshop", "18 June 2024", "A three-day history methodology workshop for members from across Nigeria's geopolitical zones, held at the Nigerian Army Resource Centre in Abuja from 29 May to 1 June 2024.", "/hsn-organize-3rd-methodology-workshop/"],
  ["HSN President visits Shehu of Borno", "18 June 2024", "The Society's president visited the Shehu of Borno during an engagement in Maiduguri, accompanied by Society representatives and historians.", null],
  ["HSN President Delivers Ortom @63 Lecture", "17 May 2024", "The Society's president delivered a guest lecture during the 63rd birthday celebration of former Benue State governor Samuel Ortom.", null],
  ["Nigeria Army Honors HSN President", "28 March 2024", "A report on the recognition of the Society's president at a Nigerian Army seminar.", null],
  ["Why Nigeria is still facing security, economic challenges – Prof Aghalino", "25 February 2024", "Aghalino discussed the relationship between historical economic structures, production and Nigeria's contemporary challenges.", "/why-nigeria-is-still-facing-security-economic-challenges-prof-aghalino/"],
  ["HSN Urges FG To Preserve History For National Development", "25 February 2024", "The Society's president called for historical awareness to inform public decisions and national development.", "/hsn-urges-fg-to-preserve-history-for-national-development/"],
  ["Prof. Akpan Emerged as DVC", "1 February 2024", "The Society congratulated member Professor Otoabasi Akpan on his appointment as Deputy Vice-Chancellor (Academics) at Akwa Ibom State University.", null],
  ["Lieutenant General Tukur Yusuf Buratai attends Council meeting", "27 January 2024", "A report on the former Chief of Army Staff's attendance as a special guest at a quarterly Council meeting.", "/lieutenant-general-tukur-yusuf-buratai-attends-council-meeting-of-historical-society-of-nigeria/"],
  ["President HSN Felicitates Nwakocha Odigie", "23 January 2024", "The Society's president congratulated Dr. Nwakocha Odigie on his promotion to Professor of History at the University of Benin.", null],
  ["Unical Presents Students for HSN Induction", "19 January 2024", "The University of Calabar presented final-year History and International Studies students for Society induction.", null],
  ["HSN Inducts Students of University of Port Harcourt", "19 January 2024", "A report on the induction of more than 200 final-year History and Diplomatic Studies students at the University of Port Harcourt.", null],
];
const fees = [
  ["Professor / Chief Lecturer", "₦25,000", "Annual"],
  ["Associate Professor / Principal Lecturer", "₦20,000", "Annual"],
  ["Senior Lecturer", "₦15,000", "Annual"],
  ["Lecturer I", "₦10,000", "Annual"],
  ["Lecturer II", "₦8,000", "Annual"],
  ["Assistant Lecturer / Lecturer III / Graduate Assistant", "₦6,000", "Annual"],
  ["Graduate Student", "₦5,000", "One year"],
  ["Undergraduate Student", "₦3,000", "Listed as one-time"],
  ["Institutional Member", "₦50,000", "Annual"],
  ["Life Member", "₦500,000", "Listed as one-time"],
];
const content: Record<string, { title: string; kicker: string; intro: string; body: string[] }> = {
  about: { title: "A society built on historical inquiry.", kicker: "WHO WE ARE", intro: "The Historical Society of Nigeria was established in 1955 at the University College Ibadan.", body: ["The Society's founding is associated with distinguished scholars including Kenneth O. Dike and Abdullahi Smith. It provides a forum for historical scholarship, research, teaching, publication and public engagement.", "Its published aims include promoting the study of Nigerian history; advocating for the place of history in education; supporting institutions and initiatives that strengthen historical study; fostering historical consciousness; and conducting and publishing research into Nigerian history."] },
  membership: { title: "Belong to a community of inquiry.", kicker: "BECOME PART OF THE SOCIETY", intro: "Membership is open to people genuinely interested in promoting historical scholarship generally and Nigerian history in particular.", body: ["The Society's published categories include Student, Associate, Professional, Life, Fellow and Institutional membership. The Society's website describes student and associate membership as having different voting and committee privileges from ordinary membership.", "Published member benefits include a membership certificate, eligibility to vote or contest for office where applicable, access to historians across the federation, updates on Society activities and publications, professional networking and information about opportunities."] },
  publications: { title: "Ideas that move history forward.", kicker: "RESEARCH & WRITING", intro: "The Journal of the Historical Society of Nigeria and the Society's book catalogue document scholarship on Nigerian and African history.", body: ["The legacy website lists journal volumes 11, 20, 22, 24 and 25, alongside a selection of books. Some digitised journal files are available from the original website."] },
  events: { title: "Where historical conversations happen.", kicker: "MEET, SHARE & DISCOVER", intro: "The Society's congresses, workshops and public lectures bring together historians, students and the wider public.", body: ["The legacy homepage advertised the 71st HSN Congress/Conference under the theme “Opposition Politics in the History of Nigeria”, scheduled for 11–16 October 2026 at the Army Headquarters Command Mess, Asokoro, Abuja. Those dates have elapsed; this is retained as an archived announcement, not an upcoming event. The legacy site also lists the 69th Congress in Yenagoa in October 2024 and a May–June 2024 event at the Nigerian Army Resource Centre, Abuja."] },
  contact: { title: "Start a conversation.", kicker: "WE WOULD LIKE TO HEAR FROM YOU", intro: "For membership, publications, events and general enquiries, send the Society a message.", body: ["The legacy website publishes more than one email address and inconsistent phone-number formats. Contact details should be confirmed by the Society before being treated as official."] },
  council: { title: "The people serving the Society.", kicker: "GOVERNANCE", intro: "The following names and roles are transcribed from the Council list published on the Society's legacy website.", body: ["This is a source snapshot, not confirmation that every appointment remains current. One South-East Council Representative entry is blank on the source page."] },
  fellows: { title: "Recognising distinguished service to history.", kicker: "FELLOWS OF THE SOCIETY", intro: "Fellowship recognises distinguished members who have made significant contributions to historical scholarship and the Society.", body: ["The legacy website has a Fellows page, but its searchable page text did not expose a reliable roster of names. We have not fabricated a directory. The names and biographies should be imported after the Society supplies or confirms an authoritative list."] },
  constitution: { title: "The Society's governing document.", kicker: "CONSTITUTION", intro: "The legacy website links to a Constitution of the Historical Society of Nigeria.", body: ["The embedded document on the source website was unavailable during content recovery. We have therefore not recreated or paraphrased constitutional provisions. Please provide an official PDF or a working document link for publication."] },
  downloads: { title: "Documents and resources.", kicker: "DOWNLOADS", intro: "A central place for Society forms, reports, conference materials and other publications.", body: ["The legacy Downloads page did not expose a usable document catalogue in the page text retrieved. We have left this page ready for verified files rather than adding guessed or broken downloads."] },
  news: { title: "News and Society activities.", kicker: "FROM THE ARCHIVE", intro: "A selection of announcements and reports preserved from the Society's published news archive.", body: ["The dates below are the publication dates shown by the legacy website. Article links point back to the original source while the archive is being migrated."] },
  books: { title: "Books from the Society's catalogue.", kicker: "BOOKS", intro: "The legacy website lists the following titles in its books catalogue.", body: ["Bibliographic details, authors, publishers, publication years and availability were not consistently exposed by the source page. Titles are transcribed as published and should be completed with the Society's records."] },
  journals: { title: "Journal of the Historical Society of Nigeria.", kicker: "JOURNALS", intro: "The Society's journal is identified on the legacy site by ISSN 0018-2540.", body: ["The source website lists Volumes 11, 20, 22, 24 and 25. Digitised PDFs for Volumes 22 and 24 were discoverable during recovery."] },
  videos: { title: "Recorded talks and Society activities.", kicker: "VIDEOS", intro: "The legacy website includes a Videos section, but individual video records were not exposed in the recovered page text.", body: ["We have not embedded or invented video entries. The Society can supply its official video links or channel details for this archive."] },
  gallery: { title: "Scholarship in community.", kicker: "MOMENTS & MEMORY", intro: "A visual celebration of learning, exchange and the people who keep historical inquiry alive.", body: ["The existing gallery contains illustrative imagery. Replace it with Society-owned or appropriately licensed photographs before launch."] },
};
export function generateStaticParams() { return Object.keys(content).map((slug) => ({ slug })); }
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  return { title: content[params.slug]?.kicker || "Historical Society" };
}
function SourceNote() {
  return <p className="note">Content recovered from the Society's legacy website in December 2026. Historical/source information is labelled where current accuracy has not been confirmed. <a href={legacy} target="_blank" rel="noreferrer">View legacy website ↗</a></p>;
}
export default function Page({ params }: { params: { slug: string } }) {
  const c = content[params.slug];
  if (!c) return <main className="section wrap"><h1>Page not found</h1><Link href="/">Return home</Link></main>;
  return <main>
    <section className="pagehero"><div className="wrap"><div className="eyebrow dark">{c.kicker}</div><h1>{c.title}</h1><p>{c.intro}</p></div></section>
    <section className="section"><div className="wrap prose">
      <aside><span>HISTORICAL SOCIETY OF NIGERIA</span><h2>Explore</h2><nav className="page-nav" aria-label="Related pages"><Link href="/about">About the Society</Link><Link href="/council">Council</Link><Link href="/membership">Membership</Link><Link href="/publications">Publications</Link><Link href="/events">Events</Link><Link href="/news">News archive</Link><Link href="/contact">Contact</Link></nav></aside>
      <article>
        {c.body.map((p) => <p className="large" key={p}>{p}</p>)}
        {params.slug === "about" && <><h2>Published aims and objectives</h2><ul><li>Promote, support and strengthen the study of Nigerian history and historical scholarship.</li><li>Advocate for the place of history in education.</li><li>Support institutions and organisations that strengthen historical study.</li><li>Promote historical consciousness among the public.</li><li>Conduct and publish research into all aspects of Nigerian history.</li></ul><div className="facts"><b>1955<small>Year established</small></b><b>Ibadan<small>Place of establishment</small></b><b>Nigeria<small>National community</small></b></div><div className="timeline"><div><span>1955</span><p>The Society is established at the University College Ibadan.</p></div><div><span>1956</span><p>The Journal of the Historical Society of Nigeria begins publication.</p></div><div><span>Today</span><p>The Society continues to support historical research, teaching, publications and public engagement.</p></div></div></>}
        {params.slug === "council" && <div className="cards">{council.map(([name, role]) => <div className="feature" key={role}><span className="eyebrow dark">{role}</span><h3>{name}</h3></div>)}</div>}
        {params.slug === "membership" && <><h2>Membership categories</h2><div className="category-grid">{["Student","Associate","Professional","Life","Fellow","Institutional"].map((category) => <div className="category-card" key={category}><span>HSN MEMBERSHIP</span><b>{category}</b></div>)}</div><p className="note">Eligibility, admission requirements, current fees and member privileges are subject to the Society's approved Constitution and current Council decisions.</p><h2>Membership benefits</h2><ul><li>Certificate of membership.</li><li>Voting and eligibility for office, subject to the Society's rules and membership status.</li><li>Networking with historians and scholars across Nigeria.</li><li>Updates on Society activities, publications and professional opportunities.</li></ul><h2>Fees listed on the legacy website</h2><p className="note">Historical reference only — these amounts have not been approved as current prices and are not used to initialize payment. The live application form uses the configured database fee schedule.</p><div className="tablewrap"><table><thead><tr><th>Membership level</th><th>Legacy listed fee</th><th>Term shown</th></tr></thead><tbody>{fees.map(([level, amount, term]) => <tr key={level}><td>{level}</td><td>{amount}</td><td>{term}</td></tr>)}</tbody></table></div><MembershipApplicationForm/></>}
        {params.slug === "publications" && <div className="cards"><Link className="feature" href="/books"><h3>Books catalogue</h3><p>Titles listed by the Society.</p><b>Explore ↗</b></Link><Link className="feature" href="/journals"><h3>Journal archive</h3><p>Available digitised issues and journal metadata.</p><b>Explore ↗</b></Link></div>}
        {params.slug === "books" && <ul>{["Federalism in Historical Perspective","Interrogating Contemporary Africa","Perspective in African","The House That Lugard Built"].map((title) => <li key={title}>{title}</li>)}</ul>}
        {params.slug === "journals" && <><ul>{[11,20,22,24,25].map((v) => <li key={v}>Journal of the Historical Society of Nigeria · Volume {v}</li>)}</ul><p><a href="https://www.historicalsocietynigeria.org.ng/wp-content/uploads/2021/08/journal-of-historical-society-of-ng-vo-22_journal.pdf" target="_blank" rel="noreferrer">Read Volume 22 (2013) PDF ↗</a></p><p><a href="https://www.historicalsocietynigeria.org.ng/wp-content/uploads/2021/08/journal-of-historical-society-of-ng-vo-24_journal.pdf" target="_blank" rel="noreferrer">Read Volume 24 (2015) PDF ↗</a></p><h2>Volume 22 · selected contents</h2><ul><li>“A Reappraisal of the Historiography of the Police in Nigeria during the Colonial Period” — Adoyi Onoja.</li><li>“An Assessment of the Partisan Role of the Nigeria Police Force in the 1962 Action Group Crisis” — Amusa Saheed Balogun.</li><li>“When Neutrality Loses Its Value: Caritas Airlift to Biafra, 1968–1970” — Jacinta C. Nwaka.</li><li>“J.S. Tarka and Ethnic Minority Agitations and Struggles in Nigeria, 1960–1980” — Patrick I. Ukase.</li><li>“Slavery and Slave Trade Remembered” — David Lishilinimle Imbua.</li></ul></>}
        {params.slug === "events" && <><h2>Archived announcements</h2><div className="cards"><div className="feature"><span className="eyebrow dark">11–16 OCTOBER 2026 · DATES ELAPSED</span><h3>71st HSN Congress/Conference</h3><p>Theme: Opposition Politics in the History of Nigeria. Venue announced: Army Headquarters Command Mess, Asokoro, Abuja.</p><p className="note">The source page advertised RSVP numbers, but the event date has passed. Registration is not offered here.</p></div><div className="feature"><span className="eyebrow dark">6–9 OCTOBER 2024</span><h3>69th Congress/Conference</h3><p>Venue announced: Golden Tulip Hotel, Yenagoa, Bayelsa State.</p></div><div className="feature"><span className="eyebrow dark">29 MAY–1 JUNE 2024</span><h3>History Methodology Workshop</h3><p>Venue: Nigerian Army Resource Centre, Abuja.</p></div></div><h2>Current event registrations</h2><EventList/></>}
        {params.slug === "news" && <div className="cards">{news.map(([title, date, summary, path]) => <article className="feature" key={title}><span className="eyebrow dark">{date}</span><h3>{title}</h3><p>{summary}</p><a href={path ? legacy + path : legacy + "/category/news/"} target="_blank" rel="noreferrer">{path ? "Read original report ↗" : "Browse source news archive ↗"}</a></article>)}</div>}
        {params.slug === "fellows" && <div className="callout"><h3>Roster awaiting source confirmation</h3><p>The original Fellows page is available, but the names were not recoverable from its public text. The Society can provide an approved roster for this directory.</p><a className="under" href={legacy + "/fellows-of-the-historical-society-of-nigeria/"} target="_blank" rel="noreferrer">Open legacy Fellows page ↗</a></div>}
        {params.slug === "constitution" && <div className="callout"><h3>Official document required</h3><p>The original embedded document was unavailable when checked. We will publish the Society's official PDF when supplied.</p><a className="under" href={legacy + "/hsn-constitution/"} target="_blank" rel="noreferrer">Check legacy Constitution page ↗</a></div>}
        {params.slug === "downloads" && <><div className="resource-row"><div><span>ARCHIVED PROGRAMME · 2023</span><h3>68th HSN Conference/Congress Programme</h3><p>The legacy website retains a page for the 68th Congress/Conference programme announcement.</p></div><a href={legacy + "/hsn-68th-conference-congress-programmes-of-events/"} target="_blank" rel="noreferrer">View source page ↗</a></div><div className="callout"><h3>More verified resources are being assembled</h3><p>Constitution, membership forms, annual reports and conference materials will be added when the Society confirms the authoritative files.</p><a className="under" href={legacy + "/downloads/"} target="_blank" rel="noreferrer">Open legacy Downloads page ↗</a></div></>}
        {params.slug === "videos" && <div className="callout"><h3>Legacy video archive</h3><p>Open the original Society video page while the Society supplies its official video catalogue.</p><a className="under" href={legacy + "/videos/"} target="_blank" rel="noreferrer">Open legacy Videos page ↗</a></div>}
        {params.slug === "gallery" && <div className="callout"><h3>Society photographs and archival media</h3><p>This gallery is reserved for photographs from HSN congresses, lectures, workshops, inductions and other official activities. We have deliberately not filled it with unrelated stock photography. Society-approved images and captions are required before publication.</p><Link className="under" href="/contact">Send media to the Society ↗</Link></div>}
        {params.slug === "contact" && <EnquiryForm kind="contact"/>}
        {params.slug === "events" && <div className="callout"><h3>Need a confirmed event programme?</h3><p>Contact the Society for current announcements and calls for papers.</p><Link className="under" href="/contact">Contact the Society ↗</Link></div>}
        {params.slug !== "contact" && <SourceNote/>}
      </article>
    </div></section>
  </main>;
}

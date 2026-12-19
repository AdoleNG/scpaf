import { Link } from "react-router-dom";
import { posts } from "../siteContent";

const paths = [
  { number: "01", title: "Families and caregivers", text: "Find plain-language information, questions to ask your care team, and places to look for support.", label: "Find resources", to: "/warriors/resources#caregivers" },
  { number: "02", title: "People living with sickle cell", text: "Explore support and referral resources and learn how to share your experience on your own terms.", label: "Find support", to: "/warriors/resources#warriors" },
  { number: "03", title: "Donors and partners", text: "Learn what is planned, how we’ll document progress, and how you can support the work.", label: "See how to help", to: "/our-work#support-our-work" },
];

export default function Home() {
  const story = posts[0];
  return <>
    <section className="scp-hero">
      <div className="scp-shell scp-hero-grid">
        <div className="scp-hero-copy">
          <p className="scp-kicker"><span /> BENUE + NASARAWA, NIGERIA</p>
          <h1>Sickle cell care should be <em>within reach.</em></h1>
          <p className="scp-lead">We help people living with sickle cell disease and their families find practical information, support, and a clearer path to care.</p>
          <div className="scp-actions"><Link className="scp-btn" to="/warriors/resources">Find help <span aria-hidden="true">→</span></Link><Link className="scp-btn scp-btn-outline" to="/sponsors/donate">Support our work</Link></div>
        </div>
        <div className="scp-hero-art" aria-hidden="true">
          <svg viewBox="0 0 520 431" fill="none" className="scp-art">
            <defs><pattern id="heroDots" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#f7d9d2" opacity=".22"/></pattern><radialGradient id="cellR"><stop stopColor="#741b3a"/><stop offset=".6" stopColor="#e28c7d"/><stop offset="1" stopColor="#a73953"/></radialGradient><linearGradient id="cellS" x1="5" y1="0" x2="192" y2="160" gradientUnits="userSpaceOnUse"><stop stopColor="#ffc4a8"/><stop offset="1" stopColor="#c14a65"/></linearGradient></defs>
            <path d="M0 0h520v431H0z" fill="url(#heroDots)"/>
            <circle cx="265" cy="210" r="154" stroke="#f3b3a3" strokeOpacity=".28"/><circle cx="265" cy="210" r="186" stroke="#f3b3a3" strokeOpacity=".16"/>
            <path d="M31 277c105 13 146-13 205-66 74-67 157-111 254-114" stroke="#ecb190" strokeOpacity=".44" strokeDasharray="4 7"/>
            <ellipse cx="164" cy="127" rx="70" ry="48" transform="rotate(-24 164 127)" fill="url(#cellR)" stroke="#f3a38f" strokeWidth="2"/>
            <ellipse cx="391" cy="291" rx="71" ry="43" transform="rotate(-26 391 291)" fill="url(#cellR)" stroke="#e1837e" strokeWidth="2"/>
            <path d="M12 22C18 15 30 12 41 27c25 36 36 54 76 70 31 12 52 11 76 4 14-4 22 6 13 16-18 22-60 36-99 32C52 143 10 106 2 62-1 45 2 32 12 22Z" transform="translate(163 148) rotate(-12 100 80) scale(1.02)" fill="url(#cellS)" stroke="#ffcfb0" strokeOpacity=".76" strokeWidth="2"/>
            <circle cx="105" cy="283" r="5" fill="#f2ae8f"/><circle cx="398" cy="95" r="4" fill="#f2ae8f"/><circle cx="437" cy="179" r="3" fill="#ffceb1"/>
          </svg>
          <span>01 / SICKLE CELL CARE</span>
        </div>
      </div>
    </section>

    <section className="scp-section scp-shell" aria-labelledby="starts-here">
      <p className="scp-kicker">START HERE</p><h2 id="starts-here">Find what you need.</h2>
      <div className="scp-card-grid">{paths.map((path) => <article className="scp-card" key={path.number}><span className="scp-card-number">{path.number}</span><h3>{path.title}</h3><p>{path.text}</p><Link className="scp-text-link" to={path.to}>{path.label} <span aria-hidden="true">→</span></Link></article>)}</div>
    </section>

    <section className="scp-band">
      <div className="scp-shell scp-split">
        <div><p className="scp-kicker">OUR WORK IN BENUE &amp; NASARAWA</p><h2>Care doesn’t stop when a family is displaced.</h2></div>
        <div><span className="scp-pill">Planned · January 2027</span><p>With HealthMedic Support Initiatives, we plan to listen to families and frontline teams in selected Benue displacement camps to understand where sickle cell care breaks down and what would help families reconnect to it.</p><Link className="scp-text-link" to="/our-work">See the assessment plan <span aria-hidden="true">→</span></Link></div>
      </div>
    </section>

    <section className="scp-section scp-shell scp-card-grid scp-last">
      <article className="scp-card"><p className="scp-kicker">VOICES OF WARRIORS &amp; CAREGIVERS</p><h2>Stories, on your terms.</h2><p>Our new interview series will make space for people living with sickle cell and their caregivers to share what they want others to know.</p><Link to="/stories" className="scp-text-link">Visit the stories page <span aria-hidden="true">→</span></Link></article>
      <article className="scp-card"><p className="scp-kicker">FROM THE BLOG</p><h2>{story.title}</h2><p>{story.summary}</p><Link to={`/blog/${story.slug}`} className="scp-text-link">Read the article <span aria-hidden="true">→</span></Link></article>
    </section>
  </>;
}

import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { displacementSources, foundation, posts, resourceGroups } from "../siteContent";

function PageTitle({ label, children, intro }) {
  useEffect(() => {
    const previous = document.title;
    document.title = `${children} | SCPAF`;
    return () => { document.title = previous; };
  }, [children]);
  return <header className="scp-page-title"><div className="scp-shell">
    <p className="scp-kicker"><span /> {label}</p><h1>{children}</h1>{intro && <p className="scp-lead">{intro}</p>}
  </div></header>;
}

function Sources({ links }) {
  return <aside className="scp-sources" aria-label="Sources"><h2>Sources</h2><ul>{links.map(([label, href]) => <li key={href}><a href={href}>{label} <span aria-hidden="true">↗</span></a></li>)}</ul></aside>;
}

function ContentLink({ to, children, className = "scp-text-link" }) {
  return to.startsWith("/") ? <Link to={to} className={className}>{children}</Link> : <a href={to} className={className}>{children}</a>;
}

export function OurWork() {
  return <>
    <PageTitle label="WHAT WE DO" intro="Our focus is Benue and Nasarawa, Nigeria. We work to make information, referrals and support easier to find for people affected by sickle cell disease.">Our work</PageTitle>
    <div className="scp-shell scp-section scp-prose">
      <h2>When families are displaced, care can be interrupted</h2>
      <p>The International Organization for Migration has documented internal displacement in Benue and Nasarawa. Moving away from home can interrupt a child’s usual clinic visits, supply of regular medicines, and follow-up appointments. In October 2026, Benue’s Primary Health Care Board reported medicine shortages in displacement camps and called for stronger referral follow-up. In November, federal officials reported displacement in communities along the Nasarawa–Benue border.</p>
      <p>Those reports describe wider challenges, not how many children living with sickle cell disease lost access to care. We want to learn directly from families and frontline teams about what is getting in the way.</p>
      <section className="scp-callout" id="benue-assessment">
        <span className="scp-pill">Planned · January 2027</span><h2>Listening to families in Benue</h2>
        <p>HealthMedic Support Initiatives plans to lead a needs assessment, with support from SCPAF, in selected camps for internally displaced people in Benue. We plan to listen to caregivers and health workers about screening, access to medicines, travel to care, and referral follow-up.</p>
        <p>The assessment will inform next steps. It is not a promise of screening, treatment, or other services. We’ll share what we learn in aggregate where it is safe to do so.</p>
      </section>
      <h2 id="support-our-work">Support the work</h2>
      <p>Support the foundation through our current fundraiser, explore a partnership, or get in touch to ask about the assessment and how we plan to report progress.</p>
      <div className="scp-actions"><Link to="/sponsors/donate" className="scp-btn">View fundraiser</Link><Link to="/contact" className="scp-btn scp-btn-outline">Contact us</Link><Link to="/warriors/programs" className="scp-text-link">Explore programme information →</Link></div>
      <Sources links={displacementSources} />
    </div>
  </>;
}

export function ResourceLibrary() {
  return <>
    <PageTitle label="SICKLE CELL RESOURCE LIBRARY" intro="Start with a trusted guide, find patient support in Nigeria, or learn more about the communities SCPAF serves.">Sickle cell resources</PageTitle>
    <div className="scp-shell scp-section">
      <nav aria-label="Resource audiences" className="scp-resource-nav">{resourceGroups.map(({ id, label }) => <a className="scp-pill" key={id} href={`#${id}`}>{label}</a>)}</nav>
      <p className="scp-disclaimer">These materials are for general information and do not replace advice from a qualified health professional.</p>
      {resourceGroups.map(({ id, label, items }) => <section key={id} className="scp-resource-group" id={id}><h2>{label}</h2><div className="scp-card-grid">{items.map(([title, source, description, url]) =>
        <article key={title} className="scp-card"><p className="scp-kicker">{source}</p><h3><ContentLink to={url}>{title} <span aria-hidden="true">{url.startsWith("/") ? "→" : "↗"}</span></ContentLink></h3><p>{description}</p></article>)}</div></section>)}
    </div>
  </>;
}

export function Stories() {
  return <>
    <PageTitle label="WARRIOR & CAREGIVER VOICES" intro="What daily life is like, what helps, and what people wish others understood.">Stories, on your terms.</PageTitle>
    <div className="scp-shell scp-section scp-prose">
      <section className="scp-callout"><span className="scp-pill">Interview series · In preparation</span><h2>Hear from warriors and caregivers</h2><p>We’re preparing a series of interviews with people living with sickle cell disease and the people who care for them. No interviews have been published yet.</p>
      <p>Taking part is voluntary. You choose what you want to share. We’ll discuss consent and privacy before recording or publishing anything.</p>
      <div className="scp-actions"><a className="scp-btn" href={`${foundation.mailto}?subject=Warrior%20and%20caregiver%20interviews`}>Ask about sharing your story</a></div>
      <p className="scp-disclaimer">Please don’t email medical records, children’s personal details, or photographs.</p></section>
    </div>
  </>;
}

function PostDate({ date }) {
  const formatted = new Intl.DateTimeFormat("en", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));
  return <time dateTime={date}>{formatted}</time>;
}

export function Blog() {
  return <>
    <PageTitle label="NEWS & UPDATES" intro="Sickle cell news, practical explainers and progress from SCPAF.">The SCPAF blog</PageTitle>
    <div className="scp-shell scp-section scp-card-grid">{posts.map((post) =>
      <article className="scp-card" key={post.slug}><p className="scp-kicker"><PostDate date={post.date} /></p><h2>{post.title}</h2><p>{post.summary}</p><Link className="scp-text-link" to={`/blog/${post.slug}`}>Read the article →</Link></article>)}</div>
  </>;
}

export function BlogArticle() {
  const { slug } = useParams();
  const post = posts.find((item) => item.slug === slug);
  if (!post) return <NotFound />;
  return <>
    <PageTitle label="NIGERIA HEALTH NEWS" intro={post.summary}>{post.title}</PageTitle>
    <article className="scp-shell scp-section scp-prose">
      <p className="scp-kicker"><PostDate date={post.date} /></p>
      {post.sections.map(([title, text]) => <section key={title}><h2>{title}</h2><p>{text}</p></section>)}
      <Sources links={post.sources} /><p><Link className="scp-text-link" to="/blog">← Back to the blog</Link></p>
    </article>
  </>;
}

export function NotFound() {
  return <><PageTitle label="PAGE NOT FOUND">That page isn’t here.</PageTitle><div className="scp-shell scp-section"><Link to="/" className="scp-btn">Back to the homepage</Link></div></>;
}

export function FoundationContact() {
  return <>
    <PageTitle label="GET IN TOUCH" intro="Questions about SCPAF, resources, volunteering, or working with us? Here’s how to reach the foundation.">Contact SCPAF</PageTitle>
    <div className="scp-shell scp-section">
      <div className="scp-card-grid">
        <section className="scp-card"><h2>Contact details</h2><ul className="scp-contact-list"><li><a href={foundation.tel}>{foundation.phone}</a></li><li><a href={foundation.whatsapp}>WhatsApp: {foundation.whatsappDisplay}</a></li><li><a href={foundation.mailto}>{foundation.email}</a></li></ul></section>
        <section className="scp-card"><h2>Registered office</h2><address>{foundation.registered}</address></section>
        <section className="scp-card"><h2>Field office</h2><address>{foundation.field}</address></section>
      </div>
      <div className="scp-actions"><Link to="/warriors/resources" className="scp-text-link">Find resources →</Link><Link to="/warriors/volunteer" className="scp-text-link">Volunteer →</Link><Link to="/sponsors/become-a-sponsor" className="scp-text-link">Sponsor our work →</Link></div>
    </div>
  </>;
}

export function FoundationAbout() {
  return <>
    <PageTitle label="ABOUT THE FOUNDATION" intro="The Sickle Cell Prevention & AIDS Foundation is a Nigerian nonprofit working primarily in Benue and Nasarawa.">About SCPAF</PageTitle>
    <div className="scp-shell scp-section scp-prose">
      <h2>What we’re here to do</h2>
      <p>We work to reduce stigma, share information people can use, and help families connect with support and care. We advocate for early diagnosis and continuity of care, especially for families facing barriers to getting to a clinic.</p>
      <h2>Where we work</h2>
      <p>Our registered office is in Keffi, Nasarawa State. Our operational base is in Makurdi, Benue State. SCPAF is registered with Nigeria’s Corporate Affairs Commission as an incorporated trustee organisation.</p>
      <div className="scp-actions"><Link className="scp-btn" to="/our-work">See our work</Link><Link className="scp-text-link" to="/about/our-board">Our board →</Link><Link className="scp-text-link" to="/contact">Office addresses →</Link></div>
    </div>
  </>;
}

export function FoundationPartners() {
  return <>
    <PageTitle label="WORK WITH US" intro="We welcome collaboration with community groups, health teams and organisations working to improve access to sickle cell care.">Partners</PageTitle>
    <div className="scp-shell scp-section scp-prose">
      <section className="scp-callout"><span className="scp-pill">Planned collaboration</span><h2>HealthMedic Support Initiatives</h2><p>HealthMedic Support Initiatives plans to lead a January 2027 needs assessment in selected Benue displacement camps, with support from SCPAF.</p><Link className="scp-text-link" to="/our-work#benue-assessment">Read about the assessment →</Link></section>
      <h2>Start a conversation</h2><p>Contact the foundation about partnership, sponsorship or collaboration. For treatment or testing, use the clinic-finder resource and confirm services with the centre directly.</p>
      <div className="scp-actions"><Link className="scp-btn" to="/contact">Contact SCPAF</Link><Link className="scp-text-link" to="/warriors/resources#warriors">Find a care centre →</Link></div>
    </div>
  </>;
}

export function FoundationDonate() {
  return <>
    <PageTitle label="SUPPORT THE FOUNDATION" intro="Help SCPAF share practical information, raise awareness and work with local partners to understand barriers to care.">Support SCPAF</PageTitle>
    <div className="scp-shell scp-section scp-prose">
      <section className="scp-callout"><h2>Give online</h2><p>Continue to GlobalGiving to view our current fundraiser and choose your donation. SCPAF does not collect card details on this website.</p>
      <div className="scp-actions"><a className="scp-btn" href={foundation.fundraiser}>Donate on GlobalGiving <span aria-hidden="true">↗</span></a></div></section>
      <h2>Other ways to help</h2><p>Explore sponsorship, volunteer with SCPAF, or contact us if you have questions about giving.</p>
      <div className="scp-actions"><Link className="scp-text-link" to="/sponsors/become-a-sponsor">Learn about sponsorship →</Link><Link className="scp-text-link" to="/warriors/volunteer">Volunteer →</Link><Link className="scp-text-link" to="/contact">Contact us →</Link></div>
    </div>
  </>;
}

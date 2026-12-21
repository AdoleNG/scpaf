import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { displacementSources, foundation, posts, resourceArticles, resourceGroups } from "../siteContent";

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

export function OurWork() {
  return <>
    <PageTitle label="WHAT WE DO" intro="Our focus is Benue and Nasarawa, Nigeria. We work to make information, referrals and support easier to find for people affected by sickle cell disease.">Our work</PageTitle>
    <div className="scp-shell scp-section scp-prose">
      <h2>When families are displaced, care can be interrupted</h2>
      <p>The International Organization for Migration has documented internal displacement in Benue and Nasarawa. Moving away from home can interrupt a child’s usual clinic visits, supply of regular medicines, and follow-up appointments. In October 2026, Benue’s Primary Health Care Board reported medicine shortages in displacement camps and called for stronger referral follow-up. In November, federal officials reported displacement in communities along the Nasarawa–Benue border.</p>
      <p>Those reports describe wider challenges, not how many children living with sickle cell disease lost access to care. We want to learn directly from families and frontline teams about what is getting in the way.</p>
      <section id="ongoing-projects" aria-labelledby="ongoing-projects-heading">
        <h2 id="ongoing-projects-heading">Ongoing projects</h2>
        <article className="scp-callout" id="continuity-of-sickle-cell-care">
          <span className="scp-pill">Ongoing · Benue and Nasarawa</span>
          <h3 className="mt-4 mb-2 text-xl font-bold text-[#1E2248]">Hydroxyurea Access Program (HAP)</h3>
          <p>{"Northern Nigeria faces a catastrophic hemoglobinopathy crisis. Nigeria now accounts for \nover 1.5 million children under 15 living with sickle cell disease (SCD)—the largest national \nchildhood SCD burden worldwide—placing enormous pressure on families and health services. \nAn estimated ~150,000 babies are born with SCD in Nigeria each year, sustaining a high \npediatric caseload and urgent need for lifelong care."}</p>
          <p>{"Conflict, communal violence, and repeated displacement in parts of northern Nigeria (including \nBenue and neighboring states have disrupted routine health services, immunization, and \nchronic-care continuity, worsening outcomes for children with chronic blood disorders. The \nrecent Lancet Commission documents how conflict-driven service breakdowns cause most \nexcess deaths through indirect health system collapse. A field study of IDP camps in Benue \nshows that insecurity, distance, and cost double or triple access barriers for people with chronic \nconditions."}</p>
          <p>{"This project will provide monthly hydroxyurea and an integrated package of clinical, \npreventive, and community services for 500 children with SCD and transfusion-dependent \nbeta-thalassemia in Benue and Nasarawa for 12 months."}</p>
          <div className="scp-actions"><a className="scp-btn" href="/projects/scpaf-continuity-of-sickle-cell-care.pdf" download>Download the project brief (PDF)</a><Link className="scp-text-link" to="/contact">Ask about the project →</Link></div>
        </article>
      </section>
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
    <PageTitle label="SCPAF RESOURCE LIBRARY" intro="Articles from the Sickle Cell Prevention & AIDS Foundation for the public, caregivers, people living with sickle cell, and donors.">Sickle cell resources</PageTitle>
    <div className="scp-shell scp-section">
      <nav aria-label="Resource audiences" className="scp-resource-nav">{resourceGroups.map(({ id, label }) => <a className="scp-pill" key={id} href={`#${id}`}>{label}</a>)}</nav>
      <p className="scp-disclaimer">These materials are for general information and do not replace advice from a qualified health professional.</p>
      {resourceGroups.map(({ id, label, intro }) => {
        const articles = resourceArticles.filter((article) => article.audiences.includes(id));
        return <section key={id} className="scp-resource-group" id={id}>
          <h2>{label}</h2>
          <p className="scp-lead mt-2">{intro}</p>
          {articles.length > 0 ? <div className="scp-card-grid scp-resource-grid">{articles.map((article) =>
            <article key={article.slug} className="scp-card"><p className="scp-kicker">SCPAF</p><h3><Link to={`/warriors/resources/${article.slug}`} className="scp-text-link">{article.title} <span aria-hidden="true">→</span></Link></h3><p>{article.summary}</p></article>)}</div> :
            <p className="scp-resource-note">SCPAF articles for this audience are in preparation.</p>}
        </section>;
      })}
    </div>
  </>;
}

export function ResourceArticle() {
  const { slug } = useParams();
  const article = resourceArticles.find((item) => item.slug === slug);
  if (!article) return <NotFound />;
  const audience = resourceGroups.find(({ id }) => id === article.audiences[0]);
  return <>
    <PageTitle label={audience?.label ?? "SCPAF resources"} intro={article.summary}>{article.title}</PageTitle>
    <article className="scp-shell scp-section scp-prose">
      <p className="scp-kicker"><PostDate date={article.publishedDate} /></p>
      {article.urgent && <section className="scp-callout" aria-label="When to get urgent help"><h2>When to get urgent help</h2><p>{article.urgent}</p></section>}
      {article.sections.map(([title, text]) => <section key={title}><h2>{title}</h2><p>{text}</p></section>)}
      <p className="scp-disclaimer">This article is for general information and does not replace advice from a qualified health professional.</p>
      <p className="scp-disclaimer">
        Adapted from the GlobalGiving report <cite>{article.source.url ? <a className="scp-text-link" href={article.source.url}>{article.source.title}</a> : article.source.title}</cite>, by {article.source.author}.
      </p>
      <Sources links={article.references} />
      <p><Link className="scp-text-link" to={`/warriors/resources#${article.audiences[0]}`}>← Back to resources</Link></p>
    </article>
  </>;
}

export function Stories() {
  return <>
    <PageTitle label="WARRIOR & CAREGIVER VOICES" intro="What daily life is like, what helps, and what people wish others understood.">Stories, on your terms.</PageTitle>
    <div className="scp-shell scp-section scp-prose">
      <section className="scp-callout"><span className="scp-pill">Interview series · In preparation</span><h2>Hear from warriors and caregivers</h2><p>We’re preparing a series of interviews with people living with sickle cell disease and the people who care for them. No interviews have been published yet.</p>
      <p>Taking part is voluntary. You choose what you want to share. We’ll discuss consent and privacy before recording or publishing anything.</p>
      <div className="scp-actions"><a className="scp-btn" href={`${foundation.mailto}?subject=Warrior%20and%20caregiver%20interviews`}>Ask about sharing your story</a></div>
      <p>The button opens a draft in your email app. If nothing opens, email us at <a href={foundation.mailto}>{foundation.email}</a>.</p>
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
    <div className="scp-shell pt-6"><a className="scp-text-link" href="/rss.xml">Subscribe via RSS</a></div>
    <div className="scp-shell scp-section scp-card-grid scp-blog-grid">{posts.map((post) =>
      <article className="scp-card" key={post.slug}><p className="scp-kicker"><PostDate date={post.date} /></p><h2>{post.title}</h2><p>{post.summary}</p><Link className="scp-text-link" to={`/blog/${post.slug}/`}>Read the article →</Link></article>)}</div>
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

import { useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Logo from "../assets/logo.png";
import { foundation } from "../siteContent";

function FacebookIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><path d="M14 22v-9h3l.45-3.5H14V7.25c0-1 .28-1.68 1.72-1.68h1.84V2.44c-.32-.04-1.41-.14-2.68-.14-2.65 0-4.46 1.61-4.46 4.57V9.5H7.43V13h2.99v9H14Z" /></svg>;
}

export default function MainLayout() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return undefined;
    }
    const frame = requestAnimationFrame(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return <div className="scp-site">
    <Navbar />
    <main id="main-content" className="scp-main" tabIndex={-1}><Outlet /></main>
    <footer className="scp-footer">
      <div className="scp-shell">
        <div className="scp-footer-grid">
          <div><strong className="scp-footer-brand"><img src={Logo} alt="" width="42" height="42" />SCPAF</strong><p>Sickle Cell Prevention &amp; AIDS Foundation</p><p>Working primarily in Benue and Nasarawa states, Nigeria.</p></div>
          <div><h2>Find your way</h2><Link to="/about/our-board">Our board</Link><Link to="/about/our-staff">Our staff</Link><Link to="/about/what-is-scd">What is sickle cell disease?</Link><Link to="/partners">Partners</Link><Link to="/warriors/volunteer">Volunteer</Link><Link to="/warriors/register">Warrior registration</Link><Link to="/sponsors/become-a-sponsor">Become a sponsor</Link><Link to="/sponsors/donate">Donate</Link></div>
          <div><h2>Get in touch</h2><a href={foundation.tel}>{foundation.phone}</a><a href={foundation.whatsapp}>Message us on WhatsApp</a><a href={foundation.mailto}>{foundation.email}</a><Link to="/contact">Office addresses</Link></div>
        </div>
        <div className="scp-footer-bottom">
          <span>© {new Date().getFullYear()} SCPAF</span>
          <div className="scp-socials">
            <a href={foundation.facebook} aria-label="SCPAF on Facebook"><FacebookIcon /><span>Facebook</span></a>
            <a href="https://www.linkedin.com/company/sickle-cell-prevention-aids-foundation" aria-label="SCPAF on LinkedIn"><strong aria-hidden="true">in</strong><span>LinkedIn</span></a>
          </div>
        </div>
      </div>
    </footer>
  </div>;
}

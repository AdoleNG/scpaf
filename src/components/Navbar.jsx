import { NavLink } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import Logo from "../assets/logo.png";

const links = [
  ["Our work", "/our-work"], ["Resources", "/warriors/resources"],
  ["Stories", "/stories"], ["Blog", "/blog"], ["About", "/about/about-us"],
  ["Contact", "/contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const close = (event) => {
      if (event.key === "Escape") { setOpen(false); toggle.current?.focus(); }
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  return (
    <header className="scp-nav">
      <a className="scp-skip" href="#main-content">Skip to content</a>
      <nav className="scp-shell scp-nav-inner" aria-label="Main navigation">
        <NavLink to="/" className="scp-brand" onClick={() => setOpen(false)}>
          <img src={Logo} alt="" width="56" height="56" />
          <span>SCPAF<small>Sickle Cell Prevention &amp; AIDS Foundation</small></span>
        </NavLink>
        <button type="button" ref={toggle} aria-expanded={open} aria-controls="scp-menu" className="scp-menu-toggle" onClick={() => setOpen(!open)}>
          {open ? "Close menu" : "Menu"}
        </button>
        <div id="scp-menu" className={open ? "scp-nav-links is-open" : "scp-nav-links"}>
          {links.map(([label, path]) => <NavLink key={path} to={path} onClick={() => setOpen(false)}>{label}</NavLink>)}
          <NavLink className="scp-btn" to="/sponsors/donate" onClick={() => setOpen(false)}>Donate <span aria-hidden="true">↗</span></NavLink>
        </div>
      </nav>
    </header>
  );
}

// Placeholder values: apne asli links aur email daalo
const EMAIL = "as.ayushh1@email.com";

const SITE = [
  ["Home", "#top"],
  ["Projects", "#projects"],
  ["About", "#about"],
  ["Skills", "#skills"],
];

const PROFILES = [
  ["GitHub", "https://github.com/asxayush"],
  ["LinkedIn", "https://www.linkedin.com/in/ayush-sinha-965212316?utm_source=share_via&utm_content=profile&utm_medium=member_android"],
  ["LeetCode", "https://leetcode.com/u/asxayush"],
  ['X', 'https://x.com/ayushcodingz'],
  ["Resume", "/resume.pdf"],
];

// Navbar wala palette
const css = `
.ft{--bg:#121214;--text:#E4E4E7;--muted:#A1A1AA;--accent:#7AA2F7;
  background:var(--bg);color:var(--text);padding:64px 0 32px}
.ft-top{display:flex;flex-wrap:wrap;gap:48px;justify-content:space-between}
.ft h2{font-size:clamp(2rem,5vw,3rem);line-height:1.1;margin:0 0 24px;max-width:12ch}
.ft a{color:inherit;text-decoration:none}
.ft a:hover{color:var(--accent)}
.ft a:focus-visible,.ft button:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.ft-actions{display:flex;gap:8px;flex-wrap:wrap}
.ft .ft-mail{background:var(--accent);color:var(--bg);padding:10px 18px;border-radius:6px;font-weight:600}
.ft .ft-mail:hover{color:var(--bg);opacity:.85}
.ft button{background:none;border:1px solid var(--muted);color:var(--text);padding:10px 14px;border-radius:6px;cursor:pointer}
.ft-cols{display:flex;gap:64px}
.ft h3{font-size:.875rem;color:var(--muted);margin:0 0 16px}
.ft ul{list-style:none;margin:0;padding:0;display:grid;gap:12px}
.ft-bottom{display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;
  margin-top:48px;padding-top:24px;border-top:1px solid #2E2E33;color:var(--muted);font-size:.875rem}
`;

import { useState } from "react";

function Column({ title, links }) {
  return (
    <nav aria-label={title}>
      <h3>{title}</h3>
      <ul>
        {links.map(([label, href]) => (
          <li key={label}>
            <a
              href={href}
              onClick={(event) => {
                if (!href.startsWith("#")) return;
                event.preventDefault();
                if (href === "#top") {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                } else {
                  document.getElementById(href.slice(1))?.scrollIntoView({ behavior: "smooth" });
                }
              }}
              {...(href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  const [status, setStatus] = useState("Copy email");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setStatus("Copied");
    } catch {
      setStatus("Copy failed");
    }
    setTimeout(() => setStatus("Copy email"), 2000);
  };

  return (
    <footer id="contact" className="ft">
      <style>{css}</style>
      <div className="ft-in mx-auto max-w-5xl px-4">
        <div className="ft-top">
          <div>
            <h2>Looking for a MERN internship. Let's talk.</h2>
            <div className="ft-actions">
              <a className="ft-mail" href={`mailto:${EMAIL}`}>Email me</a>
              <button type="button" onClick={copy}>{status}</button>
            </div>
            <p>{EMAIL}</p>
          </div>
          <div className="ft-cols">
            <Column title="Site" links={SITE} />
            <Column title="Profiles" links={PROFILES} />
          </div>
        </div>
        <div className="ft-bottom">
          <span>© {new Date().getFullYear()} Ayush</span>
          <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
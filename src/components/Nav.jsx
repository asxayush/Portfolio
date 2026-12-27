import { useState } from "react";
import { motion } from "motion/react";

const links = ["About", "Projects", "Contact"];

const scrollToId = (e, id) => {
  e.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

function Nav() {
  const [hovered, setHovered] = useState(null);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="sticky top-0 z-50 border-b border-[#2E2E33] bg-[#121214]/80 backdrop-blur"
    >
      <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="text-lg font-semibold text-[#E4E4E7]"
        >
          asxayush
        </a>

        <ul className="flex gap-1" onMouseLeave={() => setHovered(null)}>
          {links.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                onClick={(e) => scrollToId(e, link.toLowerCase())}
                onMouseEnter={() => setHovered(link)}
                className="relative block px-3 py-1.5 text-sm text-[#A1A1AA] transition-colors hover:text-[#E4E4E7]"
              >
                {hovered === link && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-[#27272A]"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative">{link}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </motion.header>
  );
}

export default Nav;
import { CONTACT } from "../lib/contact";

export default function Footer() {
  return (
    <footer className="foot" id="contact">
      {/* Small screens only: the sidebar shows these links on desktop. */}
      <nav className="foot-contact" aria-label="Contact">
        <span className="label">Contact</span>
        {CONTACT.map((c) => (
          <a key={c.label} href={c.href} target="_blank" rel="noopener noreferrer">{c.label}</a>
        ))}
      </nav>
      <span>Benedict Formarejo</span>
      <span>© 2026</span>
    </footer>
  );
}

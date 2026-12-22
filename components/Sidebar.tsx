"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ChevronLeft, ChevronRight, Menu, X } from "lucide-react";
import { CONTACT } from "../lib/contact";
import { entries } from "../lib/projects";
import { isCollapsed, setCollapsed, subscribe } from "../lib/sidebar";

export default function Sidebar() {
  const path = usePathname();
  const [open, setOpen] = useState(false); // small screens only
  const collapsed = useSyncExternalStore(subscribe, isCollapsed, () => false); // desktop only
  const side = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const onDown = (e: PointerEvent) => {
      if (!side.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const closeOnLink = (e: React.MouseEvent) => {
    if ((e.target as Element).closest("a")) setOpen(false);
  };

  const on = (href: string) => (path === href ? "on" : undefined);
  const featured = entries.filter((e) => e.group === "featured");
  const projects = entries.filter((e) => e.group === "craft");
  const beyond = entries.filter((e) => e.group === "beyond");

  return (
    <>
    <aside className="side" ref={side} onClick={closeOnLink}>
      <Link className="mark" href="/" aria-label="Home">BF</Link>
      <button
        ref={toggle}
        type="button"
        className="burger"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
      </button>
      <div id="site-menu" className={open ? "menu open" : "menu"}>
      <nav className="nav">
        <Link href="/about" className={on("/about")}>About</Link>
        <Link href="/tools" className={on("/tools")}>Tools</Link>
      </nav>
      <div className="group">
        <span className="label">Featured</span>
        {featured.map((e) => (
          <Link key={e.slug} href={`/work/${e.slug}`} className={on(`/work/${e.slug}`)}>{e.name}</Link>
        ))}
      </div>
      <div className="group">
        <span className="label">Projects</span>
        {projects.map((e) => (
          <Link key={e.slug} href={`/work/${e.slug}`} className={on(`/work/${e.slug}`)}>{e.name}</Link>
        ))}
      </div>
      <div className="group">
        <span className="label">Beyond the grid</span>
        {beyond.map((e) => (
          <Link key={e.slug} href={`/work/${e.slug}`} className={on(`/work/${e.slug}`)}>{e.name}</Link>
        ))}
      </div>
      <div className="group">
        <span className="label">Contact</span>
        {CONTACT.map((c) => (
          <a key={c.label} href={c.href} target="_blank" rel="noopener noreferrer">{c.label}</a>
        ))}
      </div>
      </div>
    </aside>
    {/* Outside the aside so its scroll area doesn't clip the button. */}
    <button
      type="button"
      className="side-toggle"
      aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      aria-expanded={!collapsed}
      aria-controls="site-menu"
      onClick={() => setCollapsed(!collapsed)}
    >
      {collapsed ? <ChevronRight size={16} aria-hidden="true" /> : <ChevronLeft size={16} aria-hidden="true" />}
    </button>
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { contact, projects } from "@/lib/site-data";

export const metadata: Metadata = { title: "Projekti", description: "Primjeri AntenaPRO instalacija antena, mreža, videonadzora i multimedije.", alternates: { canonical: "/projekti" } };

export default function ProjectsPage() {
  return <main id="main-content">
    <section className="inner-hero editorial-hero projects-hero"><div className="inner-hero-media"><Image src="/images/projekti-hero.png" alt="AntenaPRO tehničar planira antenski i komunikacijski sustav" fill priority sizes="100vw" /></div><div className="hero-grid" /><div className="shell inner-hero-content"><p className="eyebrow">Izvedeno na terenu</p><h1>Naši projekti.</h1><p>U galeriji možete pogledati kako smo montirali antene, proveli kabele i postavili opremu na različitim objektima.</p><div className="hero-actions"><Link className="button button-primary" href="/kontakt">Zatražite procjenu <span>↗</span></Link><a className="button button-ghost" href={contact.phoneHref} aria-label={`Nazovite AntenaPRO na ${contact.phoneLabel}`}>{contact.phoneLabel}</a></div></div></section>
    <section className="section"><div className="shell"><div className="filter-row" aria-label="Kategorije projekata" data-reveal="up"><span className="active">Svi projekti</span><span>Antene</span><span>Internet</span><span>Sigurnost</span><span>Multimedija</span></div><div className="projects-gallery" data-reveal-group>{projects.map((project, index) => <figure className={index % 5 === 0 ? "wide" : ""} data-reveal="clip" key={project.src}><Image src={project.src} alt={project.alt} fill sizes="(max-width: 720px) 100vw, 50vw" /><figcaption><span>{project.category}</span><strong>{project.alt}</strong></figcaption></figure>)}</div></div></section>
    <section className="compact-cta"><div className="shell" data-reveal="up"><div><p className="kicker">Procjena radova</p><h2>Planirate sličnu montažu?</h2></div><Link className="button button-light" href="/kontakt">Zatražite procjenu ↗</Link></div></section>
  </main>;
}

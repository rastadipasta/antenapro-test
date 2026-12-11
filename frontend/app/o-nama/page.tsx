import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import StatsCounters from "@/components/StatsCounters";
import { aboutSiteMetrics, contact } from "@/lib/site-data";

export const metadata: Metadata = { title: "O nama", description: "Upoznajte AntenaPRO: terenski tim iz Zagreba za antene i mreže.", alternates: { canonical: "/o-nama" } };

export default function AboutPage() {
  return <main id="main-content">
    <section className="inner-hero editorial-hero about-hero"><div className="inner-hero-media"><Image src="/images/o-nama-hero.png" alt="AntenaPRO stručnjaci planiraju antenski i mrežni sustav na krovu" fill priority sizes="100vw" /></div><div className="hero-grid" /><div className="shell inner-hero-content"><p className="eyebrow">Terenski tim iz Zagreba</p><h1>Tehničko znanje.<br />Ljudski pristup.</h1><p>ANTENAPRO j.d.o.o. osnovan je 2017. u Zagrebu. Radove tehničke zaštite izvodi naš ovlašteni partner.</p><div className="hero-actions"><Link className="button button-primary" href="/kontakt">Zatražite procjenu <span>↗</span></Link><a className="button button-ghost" href={contact.phoneHref} aria-label={`Nazovite AntenaPRO na ${contact.phoneLabel}`}>{contact.phoneLabel}</a></div></div></section>
    <section className="section"><div className="shell about-intro"><div data-reveal="left"><p className="kicker">Naša priča</p><h2>Čime se bavimo?</h2></div><div className="prose" data-reveal="right"><p>Na teren izlazimo zbog slabog TV signala, prekida interneta ili ugradnje nove opreme. Montiramo i Starlink terminale, televizore i multimedijsku opremu.</p><p>Prvo pogledamo što je već spojeno i obavimo mjerenja. Tada vam možemo reći što treba podesiti, a za što će trebati nova oprema.</p></div></div></section>
    <section className="section dark-section"><div className="shell values-grid"><div className="about-photo" data-reveal="clip"><Image src="/projects/22.JPG" alt="AntenaPRO instalacija na krovu" fill sizes="(max-width: 900px) 100vw, 45vw" /></div><div><p className="kicker" data-reveal="right">Naš standard</p><h2 data-reveal="right">Što provjeravamo na terenu?</h2><div data-reveal-group>{[["01", "Mjerenje na mjestu ugradnje"], ["02", "Dogovor o opremi i radovima"], ["03", "Provjera rada nakon montaže"]].map(([num, text]) => <div className="value-row" key={num}><span>{num}</span><strong>{text}</strong></div>)}</div></div></div></section>
    <section className="section"><StatsCounters className="shell stats-panel" metrics={aboutSiteMetrics} variant="large" /></section>
    <section className="compact-cta"><div className="shell" data-reveal="up"><div><p className="kicker">AntenaPRO na vašoj lokaciji</p><h2>Razgovarajmo o projektu.</h2></div><Link className="button button-light" href="/kontakt">Kontaktirajte nas ↗</Link></div></section>
  </main>;
}

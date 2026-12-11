import type { Metadata } from "next";
import Image from "next/image";
import { contact } from "@/lib/site-data";

export const metadata: Metadata = { title: "Kontakt", description: "Nazovite nas ili pošaljite upit za montažu i servis. Ovdje ćete pronaći radno vrijeme i područje na kojem radimo.", alternates: { canonical: "/kontakt" } };

export default function ContactPage() {
  return <main id="main-content">
    <section className="inner-hero contact-hero"><div className="inner-hero-media"><Image src="/images/kontakt-hero.png" alt="AntenaPRO tehničar razgovara s klijentom uz satelitsku antenu" fill priority sizes="100vw" /></div><div className="hero-grid" /><div className="shell inner-hero-content"><p className="eyebrow">Dogovor o montaži ili servisu</p><h1>Recite nam što<br />trebate riješiti.</h1><p>Napišite gdje se objekt nalazi i što želite postaviti ili popraviti. Ako vam je hitno, nazovite nas.</p><div className="hero-actions"><a className="button button-primary" href={`mailto:${contact.email}`}>Pošaljite e-mail <span>↗</span></a><a className="button button-ghost" href={contact.phoneHref} aria-label={`Nazovite AntenaPRO na ${contact.phoneLabel}`}>{contact.phoneLabel}</a></div></div></section>
    <section id="kontakt-forma" className="section contact-section"><div className="shell contact-page-grid">
      <aside data-reveal="right"><p className="kicker">Izravni kontakt</p><a className="contact-big" href={contact.phoneHref}>{contact.phoneLabel}</a><a className="contact-big" href={`mailto:${contact.email}`}>{contact.email}</a><div className="contact-meta"><div><span>Adresa</span><strong>{contact.address}</strong></div><div><span>Radno vrijeme</span><strong>Pon–Pet 08–18<br />Sub 08–12</strong></div><div><span>Područje rada</span><strong>Zagreb i šira okolica<br />Ostatak Hrvatske po dogovoru</strong></div></div></aside>
      <div className="form-card" data-reveal="left"><h2>Dogovorimo procjenu.</h2><p>Slanje putem obrasca privremeno je isključeno. Za dogovor nas nazovite ili nam se javite e-mailom.</p></div>
    </div></section>
    <section className="section shell content-prose" id="podaci"><h2>Podaci o društvu</h2><p>ANTENAPRO jednostavno društvo s ograničenom odgovornošću za usluge, Banatska ulica 38, Zagreb. Direktor je Ivan Kovačević.</p><p>Trgovački sud u Zagrebu · MBS 081134357 · OIB 77718126467</p><p>Temeljni kapital prema <a href="https://infobiz.fina.hr/tvrtka/antenapro-j-d-o-o/OIB-77718126467">javnom prikazu Fine</a> iznosi 13 EUR.</p><p>Poslovni račun HR54 2484 0081 1350 5506 2 vodi Raiffeisenbank Austria d.d., Magazinska cesta 69, Zagreb.</p></section>
    <section className="section shell content-prose" id="prigovor"><h2>Pisani prigovor potrošača</h2><p>Prigovor možete predati u poslovnim prostorijama, poslati poštom na ANTENAPRO j.d.o.o., Banatska ulica 38, 10040 Zagreb ili e-poštom na <a href="mailto:info@antenapro.hr">info@antenapro.hr</a>. Primitak ćemo bez odgađanja potvrditi pisanim putem. U pisanom odgovoru u roku od 15 dana od primitka navest ćemo prihvaćamo li prigovor.</p></section>
  </main>;
}

import Image from "next/image";
import Link from "next/link";
import RotatingHeroTitle from "@/components/RotatingHeroTitle";
import StatsCounters from "@/components/StatsCounters";
import { contact, projects, siteMetrics } from "@/lib/site-data";

const Arrow = () => <span aria-hidden="true">↗</span>;
const heroPrompts = ["antenu?", "videonadzor?", "Starlink?", "bolji Wi-Fi?", "TV na zid?"] as const;
const homeServices = [
  { slug: "montaza-antena", title: "Antenski sustavi", description: "Montaža, usmjeravanje i servis", image: "/images/service-antennas-studio.webp" },
  { slug: "starlink-internet-wifi", title: "Starlink i Wi-Fi", description: "Montaža terminala i proširenje Wi-Fi mreže", image: "/images/service-starlink.webp" },
  { slug: "videonadzor-alarmi", title: "Videonadzor i alarmi", description: "Ugradnja kamera, snimača i senzora", image: "/images/service-security.webp" },
  { slug: "montaza-televizora", title: "TV i multimedija", description: "Zidni nosači i spajanje opreme", image: "/images/service-tv.webp" },
] as const;

export default function Home() {
  const jsonLd = { "@context": "https://schema.org", "@type": "HomeAndConstructionBusiness", name: "AntenaPRO", url: "https://antenapro.hr", telephone: "+385993330036", email: contact.email, address: { "@type": "PostalAddress", streetAddress: "Banatska ulica 38", addressLocality: "Zagreb", addressCountry: "HR" }, areaServed: "Hrvatska" };
  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="home-hero">
        <div className="hero-image" aria-hidden="true"><Image src="/images/IMG_8108.JPG" alt="" fill priority sizes="100vw" /></div>
        <div className="hero-grid" aria-hidden="true" />
        <div className="signal-rings" aria-hidden="true"><i /><i /><i /></div>
        <div className="shell hero-copy">
          <p className="eyebrow">Zagreb i šire · Dolazak po dogovoru</p>
          <RotatingHeroTitle items={heroPrompts} />
          <p className="hero-lead">Montiramo antene, postavljamo Starlink i Wi-Fi mreže i montiramo televizore. Videonadzor ugrađuje naš ovlašteni partner. Možete nam se javiti i kad postojeća oprema prestane raditi.</p>
          <div className="hero-actions"><Link className="button button-primary" href="/kontakt">Zatražite procjenu <Arrow /></Link><a className="button button-ghost" href={contact.phoneHref}>{contact.phoneLabel}</a></div>
        </div>
        <StatsCounters className="hero-proof shell" metrics={siteMetrics.slice(0, 3)} variant="compact">
          <div className="partner-proof"><span>Ovlašteni partner</span><strong>A1 · Telemach</strong></div>
        </StatsCounters>
      </section>

      <section className="section services-home"><div className="shell">
        <div className="section-heading split-heading" data-reveal="up"><div><p className="kicker">01 / Usluge</p><h2>Što možemo ugraditi i popraviti?</h2></div><p>Odaberite uslugu za opis radova i odgovore na česta pitanja.</p></div>
        <div className="service-grid" data-reveal-group>{homeServices.map((service, index) => (
          <Link className="service-card" href={`/usluge/${service.slug}`} key={service.slug}>
            <div className="service-card-image"><Image src={service.image} alt="" fill sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 1000px) 50vw, 300px" /></div>
            <div className="service-card-copy">
              <span className="service-index">0{index + 1}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <span className="card-arrow"><Arrow /></span>
            </div>
          </Link>
        ))}</div>
      </div></section>

      <section className="section process-section"><div className="shell process-grid">
        <div className="process-photo" data-reveal="clip"><Image src="/projects/5.JPG" alt="AntenaPRO tehničar izvodi instalaciju na lokaciji" fill sizes="(max-width: 900px) 100vw, 48vw" /><div className="photo-label"><span>Montaža</span><strong>Rad na terenu</strong></div></div>
        <div className="process-copy"><p className="kicker" data-reveal="right">02 / Način rada</p><h2 data-reveal="right">Kako izgleda montaža?</h2><div className="process-steps" data-reveal-group>{[["01", "Procjena lokacije", "S vama prolazimo što trebate i pregledavamo postojeću instalaciju."], ["02", "Jasna ponuda", "Prije radova dobit ćete ponudu s opisom opreme, radova i cijenom."], ["03", "Montaža i test", "Nakon ugradnje spajamo opremu i provjeravamo kako radi."]].map(([num, title, text]) => <div className="process-step" key={num}><span>{num}</span><div><h3>{title}</h3><p>{text}</p></div></div>)}</div><Link className="text-link" href="/o-nama" data-reveal="up">Upoznajte naš način rada <Arrow /></Link></div>
      </div></section>

      <section className="section projects-home"><div className="shell">
        <div className="section-heading projects-heading" data-reveal="up"><div><p className="kicker">03 / Projekti</p><h2>Fotografije s montaža</h2></div><Link className="button button-outline" href="/projekti">Svi projekti <Arrow /></Link></div>
        <div className="featured-projects" data-reveal-group>{projects.slice(0, 4).map((project, index) => <figure className={`project-tile tile-${index + 1}`} data-reveal="clip" key={project.src}><Image src={project.src} alt={project.alt} fill sizes="(max-width: 720px) 100vw, 50vw" /><figcaption><span>{project.category}</span><strong>Izvedeno pouzdano</strong></figcaption></figure>)}</div>
      </div></section>

      <section className="section trust-section"><div className="shell trust-layout">
        <div data-reveal="left"><p className="kicker">04 / Povjerenje</p><h2>Iskustva korisnika</h2></div>
        <blockquote data-reveal="up"><div className="stars" aria-label="5 od 5 zvjezdica">★★★★★</div><p>„Ekipa točna i profesionalna. Za preporučiti”</p><footer><strong>Ž. Š.</strong><span>Google recenzija</span></footer></blockquote>
        <div className="rating-block" data-reveal="right"><strong>4,8/5</strong><span>Google ocjena na temelju 14 recenzija na dan 11. 12. 2026. Kupnju autora recenzije zasebno ne provjeravamo.</span><a href="https://reviewthis.biz/antenapro" target="_blank" rel="noreferrer">Ostavite recenziju ↗</a></div>
      </div></section>

      <section className="final-cta"><div className="signal-rings cta-rings" aria-hidden="true"><i /><i /><i /></div><div className="shell" data-reveal="up"><p className="kicker">Kontakt</p><h2>Trebate montažu ili servis?</h2><div className="hero-actions"><Link className="button button-light" href="/kontakt">Zatražite procjenu <Arrow /></Link><a className="button button-dark" href={contact.phoneHref}>{contact.phoneLabel}</a></div></div></section>
    </main>
  );
}

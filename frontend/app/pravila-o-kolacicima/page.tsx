import type { Metadata } from "next";

export const metadata: Metadata = { title: "Pravila o kolačićima", description: "Informacije o korištenju kolačića na stranici AntenaPRO." };

export default function CookiePolicy() {
  return <main id="main-content" className="legal-page"><div className="shell"><p className="kicker" data-reveal="up">Pravni dokumenti</p><h1 data-reveal="up">Pravila o kolačićima</h1><div className="content-prose" data-reveal-group>
    <p>Kolačići omogućuju rad stranice i pamte vaše postavke. Ako to dopustite, koristimo ih i za mjerenje posjećenosti.</p>
    <h2>Što su kolačići?</h2><p>Kolačići su male tekstualne datoteke koje preglednik sprema na uređaj. Tako stranica može zapamtiti vaše radnje i postavke i pri sljedećem posjetu.</p>
    <h2>Nužni kolačići</h2><p>Odluku o analitici spremamo u lokalnu pohranu preglednika (localStorage). Ostaje spremljena dok je ne promijenite ili ne izbrišete podatke stranice. Na obrascu za upite koristimo Google reCAPTCHA za zaštitu od neželjenih poruka.</p>
    <h2>Analitički kolačići</h2><p>Analitičke alate koristimo samo kada za to date privolu. Pomažu nam razumjeti posjećenost i poboljšati sadržaj stranice.</p>
    <h2>Upravljanje kolačićima</h2><p>U podnožju odaberite „Postavke kolačića”, a zatim „Samo nužni” kako biste povukli privolu za buduća mjerenja. Kolačiće možete obrisati ili blokirati u postavkama preglednika. Ako blokirate nužne funkcije, možda nećete moći poslati upit kroz obrazac.</p>
  </div></div></main>;
}

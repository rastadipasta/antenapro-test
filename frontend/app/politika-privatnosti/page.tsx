import type { Metadata } from "next";

export const metadata: Metadata = { title: "Politika privatnosti", description: "Politika privatnosti i obrada osobnih podataka tvrtke AntenaPRO." };

export default function PrivacyPolicy() {
  return <main id="main-content" className="legal-page"><div className="shell"><p className="kicker" data-reveal="up">Pravni dokumenti</p><h1 data-reveal="up">Politika privatnosti</h1><div className="content-prose" data-reveal-group>
    <p>Voditelj obrade je ANTENAPRO j.d.o.o., Banatska ulica 38, Zagreb, OIB 77718126467. Ovdje objašnjavamo kako AntenaPRO prikuplja, koristi i štiti vaše osobne podatke na stranici antenapro.hr.</p>
    <h2>1. Prikupljanje podataka</h2><p>Za obradu upita prikupljamo samo podatke koje nam sami pošaljete kroz obrazac. To uključuje ime, prezime, adresu e-pošte i poruku te broj telefona ako ga navedete.</p>
    <h2>2. Korištenje podataka</h2><p>Te podatke koristimo da vam odgovorimo, pružimo tehničku podršku, obavimo zatraženu uslugu i javimo vam se u vezi s dogovorenim radovima.</p>
    <p>Za ponudu i izvršenje ugovora obrađujemo podatke radi poduzimanja radnji na vaš zahtjev i ispunjavanja ugovora. Na opća pitanja odgovaramo na temelju legitimnog interesa za poslovnu komunikaciju. Pisane prigovore obrađujemo radi zakonske obveze. Za neobveznu analitiku osnova je vaša privola.</p>
    <h2>Tko prima podatke?</h2><p>Web3Forms prima podatke obrasca radi dostave e-pošte. Google reCAPTCHA obrađuje tehničke podatke uređaja i veze radi zaštite obrasca od neželjenih poruka, što je naš legitimni interes. Hosting i pružatelj e-pošte obrađuju podatke potrebne za rad stranice i dostavu poruka. Ako je analitika uključena i dopustite je, Google Analytics prima podatke o korištenju stranice.</p><p>Podaci se mogu obrađivati izvan Europskog gospodarskog prostora. Informacije o lokacijama i zaštitnim mjerama dostupne su u <a href="https://web3forms.com/privacy">pravilima Web3Formsa</a> i <a href="https://policies.google.com/privacy/frameworks?hl=hr">Googleovim informacijama o prijenosima</a>. Za podatke o zaštitnim mjerama koje vrijede za vaš upit obratite nam se e-poštom.</p>
    <h2>3. Zaštita i čuvanje podataka</h2><p>Podatke ne prodajemo niti ustupamo trećim stranama osim kada je to zakonski propisano ili nužno za izvršenje zatražene usluge. Čuvamo ih samo onoliko dugo koliko je potrebno za navedenu svrhu.</p>
    <h2>4. Vaša prava</h2><p>Možete zatražiti uvid, ispravak ili brisanje svojih podataka te povući privolu. Ovisno o osnovi obrade, možete tražiti ograničenje i prijenos podataka te prigovoriti obradi na temelju legitimnog interesa. Privolu za analitiku možete povući u postavkama kolačića u podnožju. Povlačenje vrijedi za buduću obradu. Pritužbu možete podnijeti <a href="https://azop.hr/">Agenciji za zaštitu osobnih podataka (AZOP)</a>. Za pitanja o privatnosti javite se na info@antenapro.hr.</p>
  </div></div></main>;
}

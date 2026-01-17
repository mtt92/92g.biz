'use client';

import Image from 'next/image';
import { Globe, Smartphone, CheckCircle2, MessageCircle, Monitor, Mail, ExternalLink } from 'lucide-react';

export default function Home() {
  const whatsappLink = 'https://wa.me/393793011064';
  const email = 'alessio@92garage.com';
  const garageLink = 'https://92garage.com';

  return (
    <div className="min-h-screen bg-brand-white">
      {/* NAVBAR */}
      <nav className="fixed top-0 w-full bg-brand-white/95 backdrop-blur-sm z-50 border-b border-brand-light/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <a href={garageLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3">
              <Image
                src="https://framerusercontent.com/images/O1NpDvDB3BboHzus6UjNFnp3aw8.png"
                alt="92Garage"
                width={50}
                height={50}
                className="rounded-lg"
              />
              <span className="text-2xl font-bold text-brand-black">92Garage</span>
            </a>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-green hover:bg-emerald-600 text-brand-white px-6 py-3 rounded-full font-semibold transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-green"
            >
              <MessageCircle className="w-5 h-5" />
              Contattaci
            </a>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left - Testo */}
            <div className="space-y-8">
              <div className="inline-block">
                <span className="bg-brand-green/10 text-brand-green px-4 py-2 rounded-full text-sm font-semibold border-2 border-brand-green/20">
                  🚀 Nuovo Servizio 92Garage
                </span>
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-brand-black leading-tight">
                Il Tuo Sito Web
                <br />
                <span className="text-gradient-green">Pronto in 48 Ore</span>
              </h1>

              <p className="text-xl text-brand-gray leading-relaxed">
                Perfetto per <span className="text-brand-green font-semibold">Concessionari</span>, <span className="text-brand-green font-semibold">Officine</span> e <span className="text-brand-green font-semibold">Gommisti</span>. 
                Fatti trovare online dai tuoi clienti.
              </p>

              {/* Price Box */}
              <div className="inline-block bg-gradient-to-br from-brand-green/5 to-brand-green/10 p-8 rounded-2xl border-2 border-brand-green/30">
                <div className="text-sm text-brand-gray mb-2">Investimento</div>
                <div className="flex items-baseline gap-3">
                  <span className="text-6xl font-bold text-brand-green">350€</span>
                  <div>
                    <div className="text-sm text-brand-black font-medium">Una tantum</div>
                  </div>
                </div>
                <div className="mt-3 text-sm text-brand-gray">Zero canoni mensili • Tuo per sempre</div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-brand-green hover:bg-emerald-600 text-brand-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 flex items-center gap-3 shadow-green"
                >
                  <MessageCircle className="w-5 h-5" />
                  Richiedi Bozza Gratis
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </a>
                
                <a
                  href={garageLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-brand-white border-2 border-brand-black hover:bg-brand-dark1 hover:text-brand-white text-brand-black px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 flex items-center gap-2"
                >
                  <ExternalLink className="w-5 h-5" />
                  Scopri 92Garage
                </a>
              </div>

              {/* Trust badges */}
              <div className="flex flex-wrap items-center gap-6 pt-4">
                <div className="flex items-center gap-2 text-sm text-brand-gray">
                  <CheckCircle2 className="w-5 h-5 text-brand-green" />
                  <span>Bozza gratuita</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-brand-gray">
                  <CheckCircle2 className="w-5 h-5 text-brand-green" />
                  <span>Consegna 48h</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-brand-gray">
                  <CheckCircle2 className="w-5 h-5 text-brand-green" />
                  <span>Zero impegno</span>
                </div>
              </div>
            </div>

            {/* Right - MOCKUP SITO */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-brand-light/30">
                <Image
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80"
                  alt="Mockup sito web automotive"
                  width={800}
                  height={600}
                  className="w-full"
                  priority
                />
                <div className="absolute top-6 right-6 bg-brand-green text-brand-white px-5 py-2 rounded-full font-bold shadow-lg">
                  100% Responsive
                </div>
              </div>
              
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-brand-green/10 rounded-full blur-3xl"></div>
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-brand-green/10 rounded-full blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="py-12 bg-brand-dark1 border-y border-brand-dark3">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <p className="text-lg text-brand-light mb-6">
            Specialisti dell'Automotive con{' '}
            <a 
              href={garageLink} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-brand-green font-semibold hover:underline"
            >
              92Garage
            </a>.
            Conosciamo perfettamente le esigenze di Concessionari, Officine e Gommisti.
          </p>
          <div className="flex flex-wrap justify-center gap-8">
            <div className="flex items-center gap-2 text-brand-white">
              <CheckCircle2 className="w-5 h-5 text-brand-green" />
              <span className="font-semibold">Esperienza Automotive</span>
            </div>
            <div className="flex items-center gap-2 text-brand-white">
              <CheckCircle2 className="w-5 h-5 text-brand-green" />
              <span className="font-semibold">Consegna Garantita 48h</span>
            </div>
            <div className="flex items-center gap-2 text-brand-white">
              <CheckCircle2 className="w-5 h-5 text-brand-green" />
              <span className="font-semibold">Zero Canoni</span>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-24 px-4 bg-brand-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-brand-black mb-4">
              Cosa Include il <span className="text-gradient-green">Pacchetto</span>
            </h2>
            <p className="text-xl text-brand-gray max-w-2xl mx-auto">
              Tutto quello che serve per essere trovato online
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Feature 1 */}
            <div className="group bg-brand-white p-8 rounded-2xl border-2 border-brand-light/50 border-hover-green transition-all duration-300 hover:shadow-green">
              <div className="w-16 h-16 bg-brand-green/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-brand-green/20 transition-colors">
                <Globe className="w-8 h-8 text-brand-green" />
              </div>
              <h3 className="text-xl font-bold text-brand-black mb-3">SEO Ottimizzato</h3>
              <p className="text-brand-gray">
                Posizionamento Google Maps e risultati locali: "officina vicino a me"
              </p>
            </div>

            {/* Feature 2 */}
            <div className="group bg-brand-white p-8 rounded-2xl border-2 border-brand-light/50 border-hover-green transition-all duration-300 hover:shadow-green">
              <div className="w-16 h-16 bg-brand-green/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-brand-green/20 transition-colors">
                <MessageCircle className="w-8 h-8 text-brand-green" />
              </div>
              <h3 className="text-xl font-bold text-brand-black mb-3">WhatsApp Diretto</h3>
              <p className="text-brand-gray">
                Bottone chat integrato per preventivi e appuntamenti immediati
              </p>
            </div>

            {/* Feature 3 */}
            <div className="group bg-brand-white p-8 rounded-2xl border-2 border-brand-light/50 border-hover-green transition-all duration-300 hover:shadow-green">
              <div className="w-16 h-16 bg-brand-green/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-brand-green/20 transition-colors">
                <Smartphone className="w-8 h-8 text-brand-green" />
              </div>
              <h3 className="text-xl font-bold text-brand-black mb-3">Mobile Perfect</h3>
              <p className="text-brand-gray">
                Design responsive. Il 90% dei clienti cerca l'officina dallo smartphone
              </p>
            </div>

            {/* Feature 4 */}
            <div className="group bg-brand-white p-8 rounded-2xl border-2 border-brand-light/50 border-hover-green transition-all duration-300 hover:shadow-green">
              <div className="w-16 h-16 bg-brand-green/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-brand-green/20 transition-colors">
                <Monitor className="w-8 h-8 text-brand-green" />
              </div>
              <h3 className="text-xl font-bold text-brand-black mb-3">Hosting Incluso</h3>
              <p className="text-brand-gray">
                Server veloce e sicuro, certificato SSL, backup automatici
              </p>
            </div>
          </div>

          {/* Lista completa */}
          <div className="mt-16 bg-brand-dark1 p-10 rounded-3xl border-2 border-brand-dark3">
            <h3 className="text-2xl font-bold text-brand-white mb-8 text-center">Inoltre ricevi anche:</h3>
            <div className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto">
              {[
                'Hosting veloce incluso 1 anno',
                'Dominio personalizzato (.it o .com)',
                'Certificato SSL sicuro (HTTPS)',
                'Google Analytics integrato',
                'Form contatti email',
                'Galleria foto/video servizi',
                'Mappa Google Maps integrata',
                'Supporto tecnico via WhatsApp',
              ].map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-brand-green flex-shrink-0" />
                  <span className="text-brand-light font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MOCKUP DEVICES */}
      <section className="py-24 px-4 bg-gradient-to-b from-brand-dark1 to-brand-dark2">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-brand-white mb-4">
              Il Tuo Sito su <span className="text-gradient-green">Ogni Dispositivo</span>
            </h2>
            <p className="text-xl text-brand-light">
              Design professionale e veloce ovunque
            </p>
          </div>

          <div className="relative flex justify-center items-end gap-8">
            {/* Desktop */}
            <div className="hidden md:block relative w-2/3">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-brand-dark3">
                <Image
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80"
                  alt="Desktop view"
                  width={800}
                  height={500}
                  className="w-full"
                />
              </div>
            </div>

            {/* Mobile */}
            <div className="relative w-72 z-10">
              <div className="relative h-[650px] rounded-[3rem] overflow-hidden shadow-2xl border-8 border-brand-black">
                <Image
                  src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80"
                  alt="Mobile view"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -top-6 -right-6 bg-brand-green text-brand-white px-6 py-3 rounded-full text-sm font-bold shadow-lg rotate-12">
                Mobile First!
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SCOPRI 92GARAGE */}
      <section className="py-24 px-4 bg-brand-white">
        <div className="max-w-5xl mx-auto text-center">
          <div className="bg-gradient-to-br from-brand-green/10 to-brand-green/5 p-12 rounded-3xl border-2 border-brand-green/20">
            <div className="mb-6">
              <ExternalLink className="w-20 h-20 text-brand-green mx-auto" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-brand-black mb-6">
              Scopri tutte le <span className="text-gradient-green">Soluzioni 92Garage</span>
            </h2>
            <p className="text-xl text-brand-gray mb-8 max-w-2xl mx-auto">
              Oltre ai siti web, offriamo soluzioni di <span className="text-brand-green font-semibold">Intelligenza Artificiale</span> per 
              automatizzare vendite, appuntamenti e assistenza clienti H24.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href={garageLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-brand-green hover:bg-emerald-600 text-brand-white px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center gap-3 shadow-green"
              >
                <ExternalLink className="w-5 h-5" />
                Visita 92Garage.com
              </a>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-brand-white border-2 border-brand-black hover:bg-brand-dark1 hover:text-brand-white text-brand-black px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                Parliamone
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA FINALE */}
      <section className="py-24 px-4 bg-brand-dark1">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl sm:text-6xl font-bold text-brand-white mb-6">
            Inizia Oggi la Tua<br />
            <span className="text-gradient-green">Presenza Online</span>
          </h2>
          <p className="text-xl text-brand-light mb-12">
            Non aspettare. I tuoi concorrenti sono già su Google.
          </p>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-4 bg-brand-green hover:bg-emerald-600 text-brand-white px-12 py-6 rounded-full font-bold text-2xl transition-all duration-300 shadow-green hover:scale-105"
          >
            <MessageCircle className="w-8 h-8" />
            Richiedi Bozza Gratis
            <span className="group-hover:translate-x-2 transition-transform">→</span>
          </a>

          <div className="mt-10 flex flex-wrap justify-center gap-8 text-sm text-brand-light">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-brand-green" />
              Nessuna carta richiesta
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-brand-green" />
              Bozza in 24 ore
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-brand-green" />
              Zero impegno
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-brand-black text-brand-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Logo */}
            <div>
              <a href={garageLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 mb-4">
                <Image
                  src="https://framerusercontent.com/images/O1NpDvDB3BboHzus6UjNFnp3aw8.png"
                  alt="92Garage"
                  width={40}
                  height={40}
                  className="rounded"
                />
                <span className="text-xl font-bold">92Garage</span>
              </a>
              <p className="text-brand-light text-sm">
                Soluzioni digitali per l'Automotive.<br />Siti Web e Intelligenza Artificiale.
              </p>
            </div>

            {/* Links */}
            <div>
              <h3 className="font-bold mb-4">Link Utili</h3>
              <ul className="space-y-2 text-brand-light text-sm">
                <li>
                  <a href={garageLink} target="_blank" rel="noopener noreferrer" className="hover:text-brand-green transition-colors flex items-center gap-1">
                    92Garage.com <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
                <li>
                  <a href={`${garageLink}/#pricing`} target="_blank" rel="noopener noreferrer" className="hover:text-brand-green transition-colors">
                    Servizi
                  </a>
                </li>
                <li>
                  <a href={`${garageLink}/about`} target="_blank" rel="noopener noreferrer" className="hover:text-brand-green transition-colors">
                    Chi Siamo
                  </a>
                </li>
              </ul>
            </div>

            {/* Contatti */}
            <div>
              <h3 className="font-bold mb-4">Contatti</h3>
              <ul className="space-y-3 text-brand-light text-sm">
                <li className="flex items-center gap-2">
                  <MessageCircle className="w-4 h-4 text-brand-green" />
                  <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="hover:text-brand-green transition-colors">
                    +39 379 301 1064
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-brand-green" />
                  <a href={`mailto:${email}`} className="hover:text-brand-green transition-colors">
                    {email}
                  </a>
                </li>
                <li className="flex items-start gap-2 mt-4">
                  <span>Calle Tuset 23-25<br />08006 Barcelona, Spain</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-brand-dark3 pt-8 text-center text-brand-light text-sm">
            <p>© 2025 <span className="font-bold text-brand-green">92Garage</span> - Tutti i diritti riservati</p>
            <p className="mt-2">AI ASSISTANTS & AGENTS BY Sim, S.L. | P.I. ESB75859389</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

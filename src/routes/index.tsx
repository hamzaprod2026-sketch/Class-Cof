import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import hero from "@/assets/hero.jpg";
import stitch from "@/assets/stitch.jpg";
import cutting from "@/assets/cutting.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Class-Cof — Confection de prêt-à-porter féminin au Maroc" },
      { name: "description", content: "Class-Cof, fabricant et exportateur de prêt-à-porter féminin basé à Fès depuis 2000. Parlez-nous de votre projet de confection." },
      { property: "og:title", content: "Class-Cof — Confection textile à Fès" },
      { property: "og:description", content: "Fabricant • Producteur • Exportateur de prêt-à-porter féminin au Maroc." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const ADDRESS = "Zone industrielle Sidi Brahim I, lot 66/4, rue Ibn Baja, Fès, Maroc";
const nav = [
  ["Entreprise", "#entreprise"],
  ["Métier", "#metier"],
  ["Production", "#production"],
  ["Export", "#export"],
  ["Contact", "#contact"],
];

function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
      { threshold: 0.15 },
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

const btn = "inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300";
const btnPrimary = `${btn} bg-accent text-accent-foreground hover:bg-ink-foreground hover:-translate-y-0.5`;
const btnDark = `${btn} bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground`;
const btnGhost = `${btn} border border-ink-foreground/40 text-ink-foreground hover:bg-ink-foreground/10`;

function Index() {
  useReveal();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", f);
    return () => window.removeEventListener("scroll", f);
  }, []);

  return (
    <div className="bg-background text-foreground">
      <header className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${scrolled ? "bg-background/90 backdrop-blur border-b border-border" : ""}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="#top" className={`font-display text-xl font-bold tracking-tight ${scrolled ? "text-foreground" : "text-ink-foreground"}`}>
            CLASS<span className="text-accent">·</span>COF
          </a>
          <nav className="hidden gap-8 md:flex">
            {nav.map(([l, h]) => (
              <a key={h} href={h} className={`text-sm transition-colors hover:text-accent ${scrolled ? "text-foreground" : "text-ink-foreground/90"}`}>{l}</a>
            ))}
          </nav>
          <a href="#devis" className={scrolled ? btnDark : btnPrimary}>Demander un devis</a>
        </div>
      </header>

      {/* HERO */}
      <section id="top" className="relative flex min-h-screen items-end overflow-hidden">
        <img src={hero} alt="Atelier de confection textile Class-Cof" width={1920} height={1088} className="absolute inset-0 h-full w-full scale-105 object-cover" />
        <div className="absolute inset-0 bg-overlay" />
        <div className="relative mx-auto w-full max-w-7xl px-6 pb-20 pt-40 text-ink-foreground">
          <p className="eyebrow reveal text-accent">Fabricant • Producteur • Exportateur</p>
          <h1 className="reveal mt-6 max-w-4xl text-5xl font-semibold leading-[1.02] md:text-7xl lg:text-8xl">
            Confection de prêt-à-porter féminin au Maroc
          </h1>
          <p className="reveal mt-8 max-w-xl text-lg text-ink-foreground/80">
            Class-Cof est votre partenaire de confection textile basé à Fès, au service des marques et donneurs d'ordre professionnels.
          </p>
          <div className="reveal mt-10 flex flex-wrap gap-4">
            <a href="#devis" className={btnPrimary}>Parler de votre projet →</a>
            <a href="#entreprise" className={btnGhost}>Découvrir Class-Cof</a>
          </div>
        </div>
      </section>

      {/* EN BREF */}
      <section id="entreprise" className="mx-auto max-w-7xl px-6 py-28">
        <div className="grid gap-16 md:grid-cols-12">
          <div className="reveal md:col-span-5">
            <p className="eyebrow text-muted-foreground">01 — Class-Cof en bref</p>
            <h2 className="mt-6 text-4xl font-semibold leading-tight md:text-5xl">Un confectionneur fassi, depuis 2000.</h2>
          </div>
          <div className="reveal md:col-span-7 md:pt-12">
            <p className="text-lg leading-relaxed text-muted-foreground">
              Classe Confection Textile Fassi (Class-Cof) est une SARL implantée dans la zone industrielle Sidi Brahim à Fès. Depuis sa création, l'entreprise est spécialisée dans la confection de vêtements féminins et développe une activité tournée vers l'export.
            </p>
            <dl className="mt-12 grid grid-cols-2 gap-px bg-border md:grid-cols-4">
              {[["2000", "Création"], ["Fès", "Maroc"], ["SARL", "Forme juridique"], ["Export", "Orientation"]].map(([v, l]) => (
                <div key={l} className="bg-background p-5">
                  <dt className="font-display text-2xl font-semibold">{v}</dt>
                  <dd className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">{l}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* METIER */}
      <section id="metier" className="bg-ink text-ink-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-28 md:grid-cols-2">
          <div className="reveal overflow-hidden">
            <img src={stitch} alt="Couture à la machine" loading="lazy" width={1024} height={1280} className="aspect-[4/5] w-full object-cover transition-transform duration-[1.5s] hover:scale-105" />
          </div>
          <div className="reveal">
            <p className="eyebrow text-accent">02 — Notre métier</p>
            <h2 className="mt-6 text-4xl font-semibold leading-tight md:text-5xl">La confection de prêt-à-porter féminin.</h2>
            <p className="mt-8 text-lg leading-relaxed text-ink-foreground/70">
              Notre cœur de métier : transformer les collections de nos partenaires en vêtements féminins confectionnés au Maroc, avec la rigueur d'un atelier industriel et l'attention d'un savoir-faire textile.
            </p>
            <ul className="mt-10 space-y-4 border-t border-ink-foreground/15 pt-8">
              {["Fabrication pour marques et enseignes", "Production destinée à l'export", "Interlocuteur unique pour votre projet"].map((t) => (
                <li key={t} className="flex items-center gap-4 text-ink-foreground/90"><span className="h-px w-8 bg-accent" />{t}</li>
              ))}
            </ul>
            <a href="#devis" className={`${btnPrimary} mt-12`}>Demander un devis</a>
          </div>
        </div>
      </section>

      {/* PRODUCTION */}
      <section id="production" className="mx-auto max-w-7xl px-6 py-28">
        <div className="reveal flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow text-muted-foreground">03 — Savoir-faire & production</p>
            <h2 className="mt-6 max-w-2xl text-4xl font-semibold leading-tight md:text-5xl">Le geste textile, au cœur de l'atelier.</h2>
          </div>
        </div>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          <div className="reveal relative overflow-hidden md:col-span-2">
            <img src={cutting} alt="Coupe du tissu" loading="lazy" width={1280} height={960} className="h-full w-full object-cover transition-transform duration-[1.5s] hover:scale-105" />
          </div>
          <div className="reveal flex flex-col gap-6">
            {["Étape de production", "Capacité industrielle", "Contrôle & finitions"].map((t, i) => (
              <div key={t} className="flex-1 border border-dashed border-border bg-card p-6">
                <span className="font-display text-sm text-accent">0{i + 1}</span>
                <h3 className="mt-3 text-lg font-semibold">{t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">Contenu à compléter avec les informations confirmées par Class-Cof.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPORT */}
      <section id="export" className="bg-secondary">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-28 md:grid-cols-2">
          <div className="reveal">
            <p className="eyebrow text-muted-foreground">04 — Export</p>
            <h2 className="mt-6 text-4xl font-semibold leading-tight md:text-5xl">Une entreprise tournée vers l'export.</h2>
            <p className="mt-8 text-lg leading-relaxed text-muted-foreground">
              Depuis Fès, Class-Cof développe une activité de confection orientée export. La proximité du Maroc avec l'Europe en fait une base de confection naturelle pour les marques européennes.
            </p>
            <a href="#devis" className={`${btnDark} mt-10`}>Parler de votre projet</a>
          </div>
          <div className="reveal">
            <svg viewBox="0 0 400 320" className="w-full" aria-label="Maroc vers Europe">
              <path d="M120 250 C 160 140, 240 110, 290 80" fill="none" stroke="var(--primary)" strokeWidth="2" className="route-line" />
              <circle cx="120" cy="250" r="9" fill="var(--accent)" />
              <circle cx="120" cy="250" r="22" fill="none" stroke="var(--accent)" opacity=".5" />
              <circle cx="290" cy="80" r="9" fill="var(--primary)" />
              <circle cx="290" cy="80" r="22" fill="none" stroke="var(--primary)" opacity=".3" />
              <text x="120" y="295" textAnchor="middle" fontSize="14" fontWeight="600" fill="var(--foreground)">Fès, Maroc</text>
              <text x="290" y="45" textAnchor="middle" fontSize="14" fontWeight="600" fill="var(--foreground)">Europe</text>
            </svg>
          </div>
        </div>
      </section>

      <QuoteForm />

      {/* CONTACT */}
      <section id="contact" className="bg-ink text-ink-foreground">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-3">
          <div>
            <p className="eyebrow text-accent">Contact</p>
            <h2 className="mt-4 text-3xl font-semibold">Visitez l'atelier.</h2>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-ink-foreground/50">Adresse</p>
            <p className="mt-3 leading-relaxed">{ADDRESS}</p>
            <a href={`https://maps.google.com/?q=${encodeURIComponent(ADDRESS)}`} target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm text-accent hover:underline">Voir sur la carte →</a>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-ink-foreground/50">Téléphone</p>
            <p className="mt-3 text-ink-foreground/70">Numéros à compléter</p>
            <a href="#devis" className={`${btnPrimary} mt-6`}>Demander un devis</a>
          </div>
        </div>
        <footer className="border-t border-ink-foreground/10">
          <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-4 px-6 py-8 text-xs text-ink-foreground/50">
            <span>© {new Date().getFullYear()} Class-Cof — Classe Confection Textile Fassi SARL</span>
            <span>Confection de prêt-à-porter féminin • Fès, Maroc</span>
          </div>
        </footer>
      </section>

      <ChatWidget />
    </div>
  );
}

function QuoteForm() {
  const [sent, setSent] = useState(false);
  const field = "w-full border-b border-border bg-transparent py-3 text-base outline-none transition-colors focus:border-primary placeholder:text-muted-foreground/60";
  const onSubmit = (e: FormEvent) => { e.preventDefault(); setSent(true); };
  return (
    <section id="devis" className="mx-auto max-w-7xl px-6 py-28">
      <div className="grid gap-16 md:grid-cols-12">
        <div className="reveal md:col-span-5">
          <p className="eyebrow text-muted-foreground">05 — Votre projet</p>
          <h2 className="mt-6 text-4xl font-semibold leading-tight md:text-5xl">Parlons de votre projet textile.</h2>
          <p className="mt-6 text-lg text-muted-foreground">Décrivez votre besoin : notre équipe revient vers vous pour en discuter.</p>
        </div>
        <div className="reveal md:col-span-7">
          {sent ? (
            <div className="border border-border bg-card p-10">
              <h3 className="text-2xl font-semibold">Merci, votre demande est bien prise en compte.</h3>
              <p className="mt-3 text-muted-foreground">Nous reviendrons vers vous rapidement.</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="grid gap-6 md:grid-cols-2">
              <input required placeholder="Nom *" className={field} />
              <input required placeholder="Entreprise *" className={field} />
              <input required placeholder="Pays *" className={field} />
              <input required type="email" placeholder="Email *" className={field} />
              <input type="tel" placeholder="Téléphone" className={field} />
              <select required defaultValue="" className={field}>
                <option value="" disabled>Type de projet *</option>
                <option>Confection / production</option>
                <option>Demande de devis</option>
                <option>Partenariat</option>
                <option>Autre</option>
              </select>
              <textarea required rows={4} placeholder="Votre message *" className={`${field} md:col-span-2`} />
              <button type="submit" className={`${btnDark} md:col-span-2 md:justify-self-start`}>Envoyer ma demande →</button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

type Msg = { from: "bot" | "me"; text: string };
const replies: Record<string, string> = {
  "Projet de confection": "Avec plaisir ! Class-Cof confectionne du prêt-à-porter féminin à Fès. Décrivez-nous votre projet via le formulaire, nous vous recontacterons.",
  "Demande de devis": "Pour un devis, remplissez le formulaire « Parlons de votre projet textile » — je vous y emmène.",
  Coordonnées: `Notre adresse : ${ADDRESS}.`,
};

function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "bot", text: "Bonjour, comment pouvons-nous vous aider ?" }]);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => end.current?.scrollIntoView({ behavior: "smooth" }), [msgs]);
  const pick = (k: string) => {
    setMsgs((m) => [...m, { from: "me", text: k }, { from: "bot", text: replies[k] ?? "" }]);
    if (k !== "Coordonnées") setTimeout(() => document.getElementById("devis")?.scrollIntoView({ behavior: "smooth" }), 900);
    else setTimeout(() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }), 900);
  };
  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="mb-3 w-80 max-w-[calc(100vw-2.5rem)] overflow-hidden border border-border bg-card shadow-2xl">
          <div className="flex items-center justify-between bg-ink px-4 py-3 text-ink-foreground">
            <div className="flex items-center gap-3">
              <span className="grid h-8 w-8 place-items-center bg-accent font-display text-xs font-bold text-accent-foreground">CC</span>
              <div><p className="text-sm font-semibold">Class-Cof</p><p className="text-[11px] text-ink-foreground/60">Équipe commerciale</p></div>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Fermer" className="text-ink-foreground/70 hover:text-ink-foreground">✕</button>
          </div>
          <div className="max-h-72 space-y-3 overflow-y-auto p-4">
            {msgs.map((m, i) => (
              <div key={i} className={m.from === "me" ? "ml-auto w-fit max-w-[85%] bg-primary px-3 py-2 text-sm text-primary-foreground" : "max-w-[85%] text-sm text-foreground"}>{m.text}</div>
            ))}
            <div ref={end} />
          </div>
          <div className="flex flex-wrap gap-2 border-t border-border p-3">
            {Object.keys(replies).map((k) => (
              <button key={k} onClick={() => pick(k)} className="border border-border px-3 py-1.5 text-xs transition-colors hover:border-primary hover:bg-secondary">{k}</button>
            ))}
          </div>
        </div>
      )}
      <button onClick={() => setOpen((o) => !o)} aria-label="Ouvrir la discussion" className="ml-auto grid h-14 w-14 place-items-center bg-primary text-primary-foreground shadow-xl transition-transform hover:scale-105">
        {open ? "✕" : (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" /></svg>
        )}
      </button>
    </div>
  );
}

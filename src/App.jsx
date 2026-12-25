import React, { useState, useEffect, useRef, useMemo } from "react";

/* ============================================================
   TimeTravel Agency — Webapp Interactive
   Single-file React app. Dark "astrolabe" theme.
   Auteurs : [À COMPLÉTER — noms des 4 membres du groupe]
   Stack : React + CSS-in-JS (zéro dépendance externe)
   ============================================================ */

const DESTINATIONS = [
  {
    id: "cretace",
    year: "-65 000 000",
    yearLabel: "Crétacé supérieur",
    name: "Le Crétacé",
    tagline: "Avant nous, le monde",
    price: 14900,
    duration: "5 jours",
    intensity: "Aventure extrême",
    palette: ["#1d3b2a", "#2f5e3f", "#8fb573"],
    blurb:
      "Foulez une Terre que nul humain n'a connue. Fougères géantes, ciel chargé de ptérosaures, et le pas sourd des derniers grands sauriens. Un voyage encadré par nos guides paléo-certifiés, à distance de sécurité réglementaire.",
    highlights: ["Observation de tyrannosaures", "Forêts primaires", "Ciel pré-météorite"],
    interests: ["nature", "aventure"],
  },
  {
    id: "florence",
    year: "1504",
    yearLabel: "Renaissance",
    name: "Florence 1504",
    tagline: "L'atelier du monde",
    price: 9800,
    duration: "4 jours",
    intensity: "Culturel",
    palette: ["#3a2a1a", "#7a4a25", "#d8a85c"],
    blurb:
      "L'année où Michel-Ange dévoile le David. Arpentez les ateliers, croisez les maîtres, respirez la térébenthine et la pierre fraîche. Florence à son apogée, quand l'art réinvente l'humain.",
    highlights: ["Dévoilement du David", "Ateliers de la Renaissance", "Marchés de l'Arno"],
    interests: ["art", "culture"],
  },
  {
    id: "paris",
    year: "1889",
    yearLabel: "Belle Époque",
    name: "Paris 1889",
    tagline: "Le siècle qui s'illumine",
    price: 7200,
    duration: "3 jours",
    intensity: "Élégance",
    palette: ["#1a2336", "#2c3e63", "#c9a45c"],
    blurb:
      "L'Exposition Universelle. La Tour Eiffel flambant neuve domine une ville électrisée par le progrès. Cafés, fiacres et lumières au gaz — la modernité naissante dans toute sa splendeur.",
    highlights: ["Tour Eiffel inaugurale", "Exposition Universelle", "Cafés de la Belle Époque"],
    interests: ["architecture", "elegance"],
  },
];

/* Rang d'un élément dans sa cascade (lu par le CSS : .rise et .art) */
const rank = (i) => ({ "--i": i });

const prefersCalm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const scrollMode = () => (prefersCalm() ? "auto" : "smooth");

const fmt = (n) => n.toLocaleString("fr-FR") + " €";

/* ---------- Visuels SVG génératifs par destination ----------
   Chaque époque a son propre mouvement (voir "scènes" dans le CSS) :
   Crétacé = la terre se soulève · Florence = croquis puis couleur
   Paris = la tour se construit, puis les lampes s'allument        */
function DestinationArt({ dest }) {
  const [c1, c2, c3] = dest.palette;
  if (dest.id === "cretace") {
    return (
      <svg className="art art-cretace" viewBox="0 0 400 280" preserveAspectRatio="xMidYMid slice" style={{ width: "100%", height: "100%" }}>
        <defs>
          <linearGradient id="sky-c" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e7c98f" /><stop offset="55%" stopColor="#c98f5a" /><stop offset="100%" stopColor={c2} />
          </linearGradient>
        </defs>
        <rect width="400" height="280" fill="url(#sky-c)" />
        <circle className="sun" cx="310" cy="70" r="34" fill="#fbe6b0" opacity="0.9" />
        {[0, 1, 2].map((i) => (
          <path key={i} className="peak" style={rank(i)} d={`M${40 + i * 130} 200 q30 -90 60 0 z`} fill={c1} opacity={0.9 - i * 0.15} />
        ))}
        <path d="M0 230 q200 -40 400 0 v50 H0 z" fill={c1} />
        <g stroke={c3} strokeWidth="2" fill="none" opacity="0.8">
          <path className="fern" style={rank(0)} d="M60 235 q-6 -30 8 -44 q14 8 6 30" />
          <path className="fern" style={rank(1)} d="M120 240 q-4 -24 10 -36 q10 8 4 26" />
        </g>
        <g className="saurian">
          <path d="M250 250 q20 -50 60 -56 q-10 22 6 30 q-30 6 -32 30 z" fill="#2a4a35" opacity="0.85" />
          <circle cx="296" cy="206" r="3" fill="#0c1a10" />
        </g>
      </svg>
    );
  }
  if (dest.id === "florence") {
    return (
      <svg className="art art-florence" viewBox="0 0 400 280" preserveAspectRatio="xMidYMid slice" style={{ width: "100%", height: "100%" }}>
        <defs>
          <linearGradient id="sky-f" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f0dcae" /><stop offset="100%" stopColor="#cf9b5e" />
          </linearGradient>
        </defs>
        <rect width="400" height="280" fill="url(#sky-f)" />
        <rect y="150" width="400" height="130" fill={c1} />
        {[20, 70, 120, 250, 300, 350].map((x, i) => (
          <rect key={i} className="ink" style={rank(i)} pathLength="1" stroke={c2} x={x} y={110 + (i % 2) * 12} width="34" height="60" fill={c2} opacity="0.92" />
        ))}
        {/* Duomo */}
        <path className="ink" style={rank(7)} pathLength="1" stroke={c2} d="M180 150 q20 -64 40 0 z" fill={c3} />
        <rect className="ink" style={rank(6)} pathLength="1" stroke={c2} x="178" y="150" width="44" height="40" fill={c2} />
        <path className="ink" style={rank(8)} pathLength="1" stroke={c2} d="M200 70 l6 18 h-12 z" fill={c3} />
        <rect x="150" y="170" width="100" height="110" fill={c1} />
        <g fill={c3} opacity="0.85">
          {[160, 180, 200, 220, 240].map((x, i) => <rect key={i} className="window" style={rank(i)} x={x} y="190" width="8" height="20" />)}
        </g>
        <rect y="250" width="400" height="30" fill="#5a3b1e" opacity="0.6" />
      </svg>
    );
  }
  // paris
  return (
    <svg className="art art-paris" viewBox="0 0 400 280" preserveAspectRatio="xMidYMid slice" style={{ width: "100%", height: "100%" }}>
      <defs>
        <linearGradient id="sky-p" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2c3e63" /><stop offset="60%" stopColor="#7d6e8f" /><stop offset="100%" stopColor="#d8a36a" />
        </linearGradient>
      </defs>
      <rect width="400" height="280" fill="url(#sky-p)" />
      <circle cx="80" cy="60" r="26" fill="#f5e3b3" opacity="0.85" />
      {/* Tour Eiffel */}
      <g stroke={c3} strokeWidth="2.5" fill="none">
        {/* tracés du sol vers le sommet, dans l'ordre de construction */}
        {["M172 240 L200 40", "M228 240 L200 40", "M168 240 L232 240", "M178 180 L222 180", "M186 130 L214 130", "M192 90 L208 90"].map((d, i) => (
          <path key={d} className={i < 2 ? "iron leg" : "iron"} style={rank(i < 2 ? 0 : i - 2)} pathLength="1" d={d} />
        ))}
      </g>
      <path className="iron" style={rank(5)} pathLength="1" d="M200 40 l0 -14" stroke={c3} strokeWidth="2" />
      <rect y="240" width="400" height="40" fill={c1} />
      {[30, 70, 300, 340, 370].map((x, i) => (
        <rect key={i} x={x} y={200 - (i % 3) * 18} width="22" height={80 + (i % 3) * 18} fill={c2} opacity="0.8" />
      ))}
      <g fill="#f5e3b3" opacity="0.9">
        {Array.from({ length: 14 }).map((_, i) => <circle key={i} className="lamp" style={rank(i)} cx={20 + i * 28} cy={244} r="1.6" />)}
      </g>
    </svg>
  );
}

/* ---------- Hook : révélation au scroll ---------- */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("is-visible");   // définitif : lance l'entrée
        e.target.classList.toggle("in-view", e.isIntersecting);       // met les boucles en pause hors écran
      }),
      { threshold: 0.15 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ---------- Chatbot scripté ---------- */
const BOT_INTRO =
  "Bonjour ! Je suis Chronos, votre conseiller TimeTravel. Posez-moi vos questions sur nos époques, les tarifs, ou laissez-moi vous orienter vers le voyage idéal.";

function botReply(input) {
  const t = input.toLowerCase();
  const has = (...k) => k.some((w) => t.includes(w));

  if (has("bonjour", "salut", "hello", "coucou", "bonsoir"))
    return "Ravi de vous accueillir ! Souhaitez-vous découvrir une époque en particulier — le Crétacé, Florence 1504 ou Paris 1889 ?";
  if (has("prix", "tarif", "coût", "cout", "combien", "budget"))
    return "Nos tarifs tout compris : Paris 1889 à partir de 7 200 €, Florence 1504 à 9 800 €, et l'expédition Crétacé à 14 900 €. Le transport temporel, l'hébergement d'époque et l'escorte sont inclus.";
  if (has("dino", "crétacé", "cretace", "préhist", "prehist"))
    return "Le Crétacé : 5 jours au temps des grands sauriens. Observation de tyrannosaures à distance réglementaire, forêts primaires et un ciel encore intact. Aventure intense, 14 900 €. Tentés ?";
  if (has("florence", "renaissance", "michel", "david", "art"))
    return "Florence 1504 : l'année du David de Michel-Ange. Ateliers, maîtres de la Renaissance et marchés de l'Arno. 4 jours, 9 800 €. Idéal pour les amoureux d'art.";
  if (has("paris", "eiffel", "1889", "belle époque", "expo"))
    return "Paris 1889 : la Tour Eiffel inaugurale et l'Exposition Universelle. Cafés, lumières au gaz et modernité naissante. 3 jours, 7 200 €. Notre destination la plus accessible.";
  if (has("conseil", "recommand", "choisir", "idéal", "ideal", "quelle époque", "quelle epoque", "lequel", "laquelle"))
    return "Avec plaisir ! Côté art et histoire → Florence 1504. Côté nature et frisson → le Crétacé. Côté élégance et architecture → Paris 1889. Vous pouvez aussi lancer notre quiz de recommandation en haut de page.";
  if (has("réserv", "reserv", "book", "date", "dispo"))
    return "Les réservations s'effectuent via le formulaire en bas de page. Indiquez l'époque et vos dates, notre bureau temporel confirme sous 48 h (heure présente).";
  if (has("sécur", "secur", "danger", "risque", "paradoxe"))
    return "Sécurité maximale : aucune interaction directe avec la trame historique n'est autorisée. Nos escortes garantissent zéro paradoxe — vous observez, vous ne modifiez jamais.";
  if (has("durée", "duree", "temps", "jours", "combien de temps"))
    return "Les séjours durent de 3 jours (Paris 1889) à 5 jours (Crétacé). Le temps subjectif vécu correspond au temps réel sur place ; à votre retour, seules quelques heures se seront écoulées au présent.";
  if (has("merci", "super", "génial", "genial", "parfait"))
    return "Tout le plaisir est pour moi. Bon voyage à travers les âges ! 🕰️";
  return "Excellente question. Je peux vous renseigner sur nos 3 époques (Crétacé, Florence 1504, Paris 1889), les tarifs, les durées, la sécurité ou la réservation. Que souhaitez-vous savoir ?";
}

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([{ from: "bot", text: BOT_INTRO }]);
  const [val, setVal] = useState("");
  const endRef = useRef(null);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: scrollMode() }); }, [msgs, open]);

  const send = () => {
    const text = val.trim();
    if (!text) return;
    setMsgs((m) => [...m, { from: "user", text }]);
    setVal("");
    setTimeout(() => setMsgs((m) => [...m, { from: "bot", text: botReply(text) }]), 400);
  };

  const quick = ["Vos tarifs ?", "Quelle époque choisir ?", "Parlez-moi du Crétacé"];

  return (
    <>
      <button className="chat-fab" onClick={() => setOpen((o) => !o)} aria-label="Ouvrir le chat">
        {open ? "✕" : "🕰️"}
      </button>
      {open && (
        <div className="chat-panel" role="dialog" aria-label="Assistant Chronos">
          <div className="chat-head">
            <div>
              <strong>Chronos</strong>
              <span className="chat-status">● en ligne</span>
            </div>
            <small>Conseiller temporel</small>
          </div>
          <div className="chat-body">
            {msgs.map((m, i) => (
              <div key={i} className={`bubble rise ${m.from}`}>{m.text}</div>
            ))}
            <div ref={endRef} />
          </div>
          <div className="chat-quick">
            {quick.map((q) => (
              <button key={q} onClick={() => { setVal(q); setTimeout(send, 0); }}>{q}</button>
            ))}
          </div>
          <div className="chat-input">
            <input
              value={val}
              onChange={(e) => setVal(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Posez-moi vos questions sur les voyages temporels..."
              aria-label="Message"
            />
            <button onClick={send} aria-label="Envoyer">➤</button>
          </div>
        </div>
      )}
    </>
  );
}

/* ---------- Quiz de recommandation ---------- */
const QUIZ = [
  { q: "Quel type d'expérience recherchez-vous ?", a: [["Culturelle et artistique", "art"], ["Aventure et nature", "aventure"], ["Élégance et raffinement", "elegance"]] },
  { q: "Votre période de prédilection ?", a: [["Histoire moderne (XIXe siècle)", "elegance"], ["Temps anciens et origines", "aventure"], ["Renaissance et classicisme", "art"]] },
  { q: "Vous préférez :", a: [["L'effervescence urbaine", "elegance"], ["La nature sauvage", "aventure"], ["L'art et l'architecture", "art"]] },
  { q: "Votre activité idéale :", a: [["Flâner dans une ville lumière", "elegance"], ["Observer une faune unique", "aventure"], ["Explorer ateliers et musées", "art"]] },
];
const QUIZ_MAP = { art: "florence", aventure: "cretace", elegance: "paris" };

function Quiz({ onResult }) {
  const [step, setStep] = useState(0);
  const [scores, setScores] = useState({ art: 0, aventure: 0, elegance: 0 });

  const pick = (tag) => {
    const ns = { ...scores, [tag]: scores[tag] + 1 };
    if (step + 1 < QUIZ.length) { setScores(ns); setStep(step + 1); }
    else {
      const winner = Object.entries(ns).sort((a, b) => b[1] - a[1])[0][0];
      onResult(DESTINATIONS.find((d) => d.id === QUIZ_MAP[winner]));
    }
  };
  const reset = () => { setStep(0); setScores({ art: 0, aventure: 0, elegance: 0 }); };

  return (
    <div className="quiz-card">
      <div className="quiz-progress">
        {QUIZ.map((_, i) => <span key={i} className={i <= step ? "on" : ""} />)}
      </div>
      {/* key={step} : chaque question rejoue son entrée */}
      <div key={step}>
        <h3 className="rise">{QUIZ[step].q}</h3>
        <div className="quiz-opts">
          {QUIZ[step].a.map(([label, tag], i) => (
            <div className="rise" style={rank(i + 1)} key={label}>
              <button onClick={() => pick(tag)}>{label}</button>
            </div>
          ))}
        </div>
      </div>
      <button className="quiz-reset" onClick={reset}>Recommencer</button>
    </div>
  );
}

/* ---------- App ---------- */
export default function App() {
  useReveal();
  const [active, setActive] = useState(null);     // modal destination
  const [reco, setReco] = useState(null);         // résultat quiz
  const [booking, setBooking] = useState({ dest: "paris", date: "", name: "", email: "", done: false });
  const heroRef = useRef(null);

  // parallax léger du hero, plafonné pour que le ciel ne quitte pas la section
  useEffect(() => {
    const onScroll = () => {
      if (heroRef.current) heroRef.current.style.setProperty("--y", `${Math.min(window.scrollY * 0.12, 90)}px`);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: scrollMode() });

  const submitBooking = () => {
    if (!booking.date || !booking.name || !booking.email) return;
    setBooking((b) => ({ ...b, done: true }));
  };

  return (
    <div className="app">
      <style>{CSS}</style>

      {/* NAV */}
      <header className="nav">
        <div className="brand" onClick={() => scrollTo("top")}>
          <span className="brand-mark">⧗</span> TimeTravel<em>Agency</em>
        </div>
        <nav>
          <button onClick={() => scrollTo("destinations")}>Destinations</button>
          <button onClick={() => scrollTo("quiz")}>Trouver mon voyage</button>
          <button onClick={() => scrollTo("booking")} className="nav-cta">Réserver</button>
        </nav>
      </header>

      {/* HERO */}
      <section id="top" className="hero" ref={heroRef}>
        <div className="hero-stars" />
        <div className="hero-inner">
          <p className="eyebrow rise">Agence de voyage temporel · depuis 2387</p>
          <h1 className="rise" style={rank(1)}>Choisissez votre<br /><span>siècle</span>.</h1>
          <p className="lede rise" style={rank(2)}>
            Trois époques. Une seule porte. Nous escortons les voyageurs à travers le temps
            vers les instants où le monde a changé de visage.
          </p>
          <div className="hero-cta rise" style={rank(3)}>
            <button className="btn-gold" onClick={() => scrollTo("destinations")}>Explorer les époques</button>
            <button className="btn-ghost" onClick={() => scrollTo("quiz")}>Trouver mon voyage idéal</button>
          </div>
          <div className="hero-coords rise" style={rank(4)}>
            {DESTINATIONS.map((d) => (
              <button key={d.id} onClick={() => scrollTo("destinations")}>
                <strong>{d.year}</strong><span>{d.yearLabel}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="scroll-hint">défiler ↓</div>
      </section>

      {/* AGENCE */}
      <section className="agency" data-reveal>
        <div className="agency-grid">
          <div>
            <p className="eyebrow rise">L'agence</p>
            <h2 className="rise" style={rank(1)}>Le temps n'est pas une ligne. C'est une destination.</h2>
          </div>
          <div className="agency-text">
            <p className="rise" style={rank(2)}>
              Depuis l'invention du transit chronométrique, TimeTravel Agency est la seule maison
              habilitée à conduire des voyageurs civils vers le passé. Chaque expédition est encadrée
              par des guides certifiés et respecte le protocole de non-interférence.
            </p>
            <div className="stats">
              <div className="rise" style={rank(3)}><strong>3</strong><span>époques ouvertes</span></div>
              <div className="rise" style={rank(4)}><strong>0</strong><span>paradoxe enregistré</span></div>
              <div className="rise" style={rank(5)}><strong>2 412</strong><span>voyageurs escortés</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* DESTINATIONS + TIMELINE */}
      <section id="destinations" className="dest">
        <div className="dest-head" data-reveal>
          <p className="eyebrow rise">Les destinations</p>
          <h2 className="rise" style={rank(1)}>Trois portes vers l'Histoire</h2>
        </div>
        <div className="timeline">
          <div className="timeline-rail"><div className="timeline-fill" /></div>
          {DESTINATIONS.map((d, i) => (
            <article className={`dest-card ${i % 2 ? "right" : "left"}`} key={d.id} data-reveal>
              <div className="dest-node"><span className="rise" style={rank(1)}>{d.year}</span></div>
              <div className="dest-visual rise"><DestinationArt dest={d} /></div>
              <div className="dest-info">
                <p className="dest-tag rise" style={rank(2)}>{d.yearLabel} · {d.intensity}</p>
                <h3 className="rise" style={rank(3)}>{d.name}</h3>
                <p className="dest-line rise" style={rank(4)}>{d.tagline}</p>
                <p className="dest-blurb rise" style={rank(5)}>{d.blurb}</p>
                <div className="dest-foot rise" style={rank(6)}>
                  <span className="dest-price">{fmt(d.price)}<small> / {d.duration}</small></span>
                  <button onClick={() => setActive(d)}>Détails →</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* QUIZ */}
      <section id="quiz" className="quiz-sec" data-reveal>
        <div className="quiz-head">
          <p className="eyebrow rise">Recommandation personnalisée</p>
          <h2 className="rise" style={rank(1)}>Quelle époque vous attend ?</h2>
          <p className="lede rise" style={rank(2)}>Quatre questions. Notre conseiller détermine votre destination idéale.</p>
        </div>
        {reco ? (
          <div className="reco">
            <p className="reco-label rise">Votre époque idéale</p>
            <h3 className="rise" style={rank(1)}>{reco.name}</h3>
            <div className="reco-visual rise" style={rank(2)}><DestinationArt dest={reco} /></div>
            <p className="rise" style={rank(3)}>{reco.blurb}</p>
            <div className="reco-actions rise" style={rank(4)}>
              <button className="btn-gold" onClick={() => { setActive(reco); }}>Voir le détail</button>
              <button className="btn-ghost" onClick={() => setReco(null)}>Refaire le quiz</button>
            </div>
          </div>
        ) : (
          <div className="rise" style={rank(3)}><Quiz onResult={setReco} /></div>
        )}
      </section>

      {/* RÉSERVATION */}
      <section id="booking" className="booking" data-reveal>
        <div className="booking-grid">
          <div>
            <p className="eyebrow rise">Réservation</p>
            <h2 className="rise" style={rank(1)}>Embarquez pour le passé</h2>
            <p className="lede rise" style={rank(2)}>Sélectionnez votre époque et vos dates. Notre bureau temporel confirme sous 48 h.</p>
          </div>
          {booking.done ? (
            <div className="booking-done rise">
              <span className="check">✓</span>
              <h3>Demande envoyée</h3>
              <p>
                Merci {booking.name}. Votre voyage vers <strong>{DESTINATIONS.find((d) => d.id === booking.dest).name}</strong>{" "}
                le {booking.date} est en cours de validation. Un courrier chronométrique vous parviendra à {booking.email}.
              </p>
              <button className="btn-ghost" onClick={() => setBooking({ dest: "paris", date: "", name: "", email: "", done: false })}>
                Nouvelle réservation
              </button>
            </div>
          ) : (
            <div className="booking-form rise" style={rank(3)}>
              <label>Époque
                <select value={booking.dest} onChange={(e) => setBooking({ ...booking, dest: e.target.value })}>
                  {DESTINATIONS.map((d) => <option key={d.id} value={d.id}>{d.name} — {fmt(d.price)}</option>)}
                </select>
              </label>
              <label>Date de départ
                <input type="date" value={booking.date} onChange={(e) => setBooking({ ...booking, date: e.target.value })} />
              </label>
              <label>Nom complet
                <input type="text" value={booking.name} placeholder="Votre nom" onChange={(e) => setBooking({ ...booking, name: e.target.value })} />
              </label>
              <label>Email
                <input type="email" value={booking.email} placeholder="vous@exemple.fr" onChange={(e) => setBooking({ ...booking, email: e.target.value })} />
              </label>
              <button className="btn-gold full" onClick={submitBooking}>Demander une réservation</button>
              <p className="booking-note">Paiement à la confirmation. Annulation gratuite jusqu'à 72 h avant le transit.</p>
            </div>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="foot">
        <div className="foot-brand"><span className="brand-mark">⧗</span> TimeTravel Agency</div>
        <p>Projet pédagogique — Mastère Digital & IA · Ynov Campus</p>
        <p className="foot-credits">
          Réalisé avec React · Chatbot Chronos (moteur scripté) · Visuels SVG génératifs<br />
          Réalisé par Nacim Simoussa
        </p>
      </footer>

      {/* MODAL DÉTAIL */}
      {active && (
        <div className="modal" onClick={() => setActive(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button className="modal-x" onClick={() => setActive(null)}>✕</button>
            <div className="modal-visual"><DestinationArt dest={active} /></div>
            <div className="modal-body">
              <p className="eyebrow">{active.yearLabel} · {active.year}</p>
              <h3>{active.name}</h3>
              <p>{active.blurb}</p>
              <ul className="modal-high">
                {active.highlights.map((h) => <li key={h}>{h}</li>)}
              </ul>
              <div className="modal-meta">
                <span>{fmt(active.price)}</span><span>{active.duration}</span><span>{active.intensity}</span>
              </div>
              <button className="btn-gold full" onClick={() => { setActive(null); setBooking((b) => ({ ...b, dest: active.id })); scrollTo("booking"); }}>
                Réserver cette époque
              </button>
            </div>
          </div>
        </div>
      )}

      <Chatbot />
    </div>
  );
}

/* ---------- Styles ---------- */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Inter:wght@300;400;500;600&display=swap');
:root{
  --night:#0B1026; --slate:#13183A; --brass:#C9A45C; --parch:#E8D9B5; --astral:#7B9EC4;
  --line:rgba(201,164,92,.22);
  /* mouvement : profil "luxe", lent et sans rebond */
  --ease-out:cubic-bezier(.22,.61,.36,1);
  --ease-soft:cubic-bezier(.4,0,.2,1);
  --ease-loop:cubic-bezier(.37,0,.63,1);
  --quick:.18s; --std:.6s; --slow:1.1s;
  --step:70ms; --shift:20px;
}
*{box-sizing:border-box;margin:0;padding:0}
.app{background:var(--night);color:var(--parch);font-family:'Inter',sans-serif;overflow-x:hidden}
h1,h2,h3{font-family:'Cormorant Garamond',serif;font-weight:600;letter-spacing:.01em;color:#fff}
.eyebrow{font-size:.72rem;letter-spacing:.32em;text-transform:uppercase;color:var(--brass);margin-bottom:.9rem}
.lede{color:var(--astral);font-size:1.05rem;line-height:1.7;max-width:46ch}
.btn-gold{background:var(--brass);color:#1a1408;border:none;padding:.85rem 1.6rem;border-radius:2px;font-weight:600;font-size:.9rem;cursor:pointer;letter-spacing:.02em;transition:background-color var(--quick) var(--ease-soft),transform var(--quick) var(--ease-soft)}
.btn-gold:hover{background:#d9b873;transform:translateY(-2px)}
.btn-gold:active,.btn-ghost:active{transform:scale(.98)}
.btn-gold.full{width:100%;margin-top:.6rem}
.btn-ghost{background:transparent;color:var(--parch);border:1px solid var(--line);padding:.85rem 1.6rem;border-radius:2px;font-weight:500;font-size:.9rem;cursor:pointer;transition:border-color var(--quick) var(--ease-soft),color var(--quick) var(--ease-soft),transform var(--quick) var(--ease-soft)}
.btn-ghost:hover{border-color:var(--brass);color:#fff}

/* entrées : une seule signature, décalée par --i.
   "translate" (et non "transform") pour ne pas écraser les transform de position et de survol.
   Dans une section pas encore vue, l'animation attend sur sa première image. */
.rise{animation:rise var(--std) var(--ease-out) calc(var(--i,0)*var(--step)) backwards}
@keyframes rise{from{opacity:0;translate:0 var(--shift)}}
[data-reveal]:not(.is-visible) .rise,[data-reveal]:not(.in-view) .art *{animation-play-state:paused}

/* scènes : un mouvement par époque */
.art *{transform-box:fill-box}
.art{--wait:.35s}
/* Crétacé : masse, lenteur, la terre se soulève */
.art-cretace .sun{animation:sun-up 1.2s var(--ease-out) var(--wait) backwards}
.art-cretace .peak{animation:uplift var(--slow) var(--ease-out) calc(var(--wait) + var(--i)*.14s) backwards}
.art-cretace .saurian{animation:prowl var(--slow) var(--ease-out) calc(var(--wait) + .5s) backwards}
.art-cretace .fern{transform-origin:50% 100%;animation:sprout .8s var(--ease-out) calc(var(--wait) + .45s + var(--i)*.12s) backwards,sway calc(5s + var(--i)*1.5s) var(--ease-loop) 2s infinite}
@keyframes sun-up{from{opacity:0;translate:0 46px}}
@keyframes uplift{from{translate:0 78px}}
@keyframes prowl{from{opacity:0;translate:34px 0}}
@keyframes sprout{from{scale:1 0}}
@keyframes sway{25%{rotate:2.5deg}75%{rotate:-2.5deg}}
/* Florence : le trait d'abord, la couleur ensuite */
.art-florence .ink{stroke-width:1.4;stroke-dasharray:1;stroke-opacity:0;animation:sketch 1.1s var(--ease-soft) calc(var(--wait) + var(--i)*55ms) backwards}
.art-florence .window{animation:kindle .5s var(--ease-out) calc(var(--wait) + 1.1s + var(--i)*50ms) backwards,glow 4.5s var(--ease-loop) calc(2.5s + var(--i)*.6s) infinite}
@keyframes sketch{0%{stroke-dashoffset:1;stroke-opacity:1;fill-opacity:0}55%{stroke-dashoffset:0;stroke-opacity:1;fill-opacity:0}100%{stroke-dashoffset:0;stroke-opacity:0;fill-opacity:1}}
@keyframes kindle{from{opacity:0}}
@keyframes glow{50%{opacity:.6}}
/* Paris : le fer monte, puis la ville s'illumine */
.art-paris .iron{stroke-dasharray:1;animation:build .3s var(--ease-soft) calc(var(--wait) + var(--i)*.16s) backwards}
.art-paris .leg{animation-duration:.9s}
.art-paris .lamp{animation:kindle .25s var(--ease-out) calc(var(--wait) + 1s + var(--i)*35ms) backwards,glow calc(2.6s + var(--i)*.17s) var(--ease-loop) calc(2.5s + var(--i)*.23s) infinite}
@keyframes build{from{stroke-dashoffset:1;stroke-opacity:0}10%{stroke-opacity:1}}

/* nav */
.nav{position:fixed;top:0;left:0;right:0;z-index:50;display:flex;justify-content:space-between;align-items:center;padding:1rem 2.4rem;background:rgba(11,16,38,.78);backdrop-filter:blur(12px);border-bottom:1px solid var(--line)}
.brand{font-family:'Cormorant Garamond',serif;font-size:1.4rem;color:#fff;cursor:pointer;letter-spacing:.02em}
.brand em{color:var(--brass);font-style:normal}
.brand-mark{color:var(--brass);margin-right:.3rem}
.nav nav{display:flex;gap:.4rem;align-items:center}
.nav nav button{background:none;border:none;color:var(--parch);font-family:'Inter';font-size:.85rem;padding:.5rem .9rem;cursor:pointer;border-radius:2px;transition:color var(--quick) var(--ease-soft),background-color var(--quick) var(--ease-soft)}
.nav nav button:hover{color:#fff}
.nav-cta{border:1px solid var(--brass)!important;color:var(--brass)!important}
.nav-cta:hover{background:var(--brass);color:#1a1408!important}

/* hero */
.hero{--step:100ms;position:relative;overflow:hidden;min-height:100vh;display:flex;align-items:center;padding:7rem 2.4rem 3rem;background:radial-gradient(120% 90% at 70% 10%,#1c2550 0%,var(--night) 55%)}
.hero-stars{position:absolute;inset:0;background-image:radial-gradient(1.5px 1.5px at 20% 30%,#fff,transparent),radial-gradient(1px 1px at 60% 20%,#fff,transparent),radial-gradient(1.5px 1.5px at 80% 60%,var(--astral),transparent),radial-gradient(1px 1px at 35% 70%,#fff,transparent),radial-gradient(1px 1px at 90% 40%,#fff,transparent),radial-gradient(1.5px 1.5px at 10% 80%,var(--brass),transparent);opacity:.5;transform:translateY(var(--y,0))}
.hero-inner{position:relative;max-width:760px}
.hero h1{font-size:clamp(3.4rem,9vw,6.6rem);line-height:.96;margin:.4rem 0 1.4rem}
.hero h1 span{color:var(--brass);font-style:italic}
.hero-cta{display:flex;gap:1rem;margin:2rem 0 3rem;flex-wrap:wrap}
.hero-coords{display:flex;gap:0;border-top:1px solid var(--line);padding-top:1.4rem}
.hero-coords button{background:none;border:none;border-right:1px solid var(--line);padding:.2rem 1.6rem;text-align:left;cursor:pointer;color:var(--parch)}
.hero-coords button:first-child{padding-left:0}
.hero-coords button:last-child{border-right:none}
.hero-coords strong{display:block;font-family:'Cormorant Garamond';font-size:1.5rem;color:var(--brass)}
.hero-coords span{font-size:.7rem;letter-spacing:.12em;text-transform:uppercase;color:var(--astral)}
.scroll-hint{position:absolute;bottom:1.6rem;left:50%;transform:translateX(-50%);font-size:.72rem;letter-spacing:.3em;text-transform:uppercase;color:var(--astral);animation:bob 2.6s var(--ease-loop) infinite}
@keyframes bob{0%,100%{transform:translate(-50%,0)}50%{transform:translate(-50%,8px)}}

/* agency */
.agency{padding:6rem 2.4rem;border-top:1px solid var(--line)}
.agency-grid{max-width:1100px;margin:0 auto;display:grid;grid-template-columns:1fr 1fr;gap:3rem}
.agency h2{font-size:clamp(2rem,4vw,3rem);line-height:1.05}
.agency-text p{color:var(--astral);line-height:1.8;margin-bottom:2rem}
.stats{display:flex;gap:2.4rem}
.stats strong{font-family:'Cormorant Garamond';font-size:2.4rem;color:var(--brass);display:block}
.stats span{font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:var(--astral)}

/* destinations / timeline */
.dest{padding:5rem 2.4rem 6rem}
.dest-head{text-align:center;margin-bottom:4rem}
.dest-head h2{font-size:clamp(2.2rem,5vw,3.4rem)}
.timeline{position:relative;max-width:1080px;margin:0 auto}
.timeline-rail{position:absolute;left:50%;top:0;bottom:0;width:2px;background:var(--line);transform:translateX(-50%)}
.timeline-fill{position:absolute;top:0;left:0;width:100%;height:100%;background:linear-gradient(var(--brass),transparent);opacity:.6}
.dest-card{position:relative;display:grid;grid-template-columns:1fr 1fr;gap:2.4rem;margin-bottom:4.5rem;align-items:center}
.dest-card.right .dest-visual{order:2}
.dest-node{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:3}
.dest-node span{display:block;background:var(--night);border:1px solid var(--brass);color:var(--brass);font-family:'Cormorant Garamond';font-size:.9rem;padding:.3rem .7rem;border-radius:2px;white-space:nowrap}
.dest-visual{height:280px;border:1px solid var(--line);border-radius:4px;overflow:hidden;box-shadow:0 20px 50px rgba(0,0,0,.4)}
.dest-tag{font-size:.72rem;letter-spacing:.18em;text-transform:uppercase;color:var(--brass);margin-bottom:.5rem}
.dest-info h3{font-size:2.2rem;margin-bottom:.2rem}
.dest-line{font-style:italic;font-family:'Cormorant Garamond';font-size:1.2rem;color:var(--astral);margin-bottom:1rem}
.dest-blurb{color:var(--astral);line-height:1.7;margin-bottom:1.4rem}
.dest-foot{display:flex;justify-content:space-between;align-items:center;border-top:1px solid var(--line);padding-top:1rem}
.dest-price{font-family:'Cormorant Garamond';font-size:1.5rem;color:#fff}
.dest-price small{font-size:.8rem;color:var(--astral);font-family:'Inter'}
.dest-foot button{background:none;border:none;color:var(--brass);cursor:pointer;font-size:.9rem;letter-spacing:.04em}
.dest-foot button:hover{color:#fff}

/* quiz */
.quiz-sec{padding:6rem 2.4rem;background:linear-gradient(180deg,var(--night),var(--slate));border-top:1px solid var(--line)}
.quiz-head{text-align:center;max-width:600px;margin:0 auto 3rem}
.quiz-head h2{font-size:clamp(2rem,4vw,3rem)}
.quiz-card,.reco{max-width:620px;margin:0 auto;background:rgba(11,16,38,.6);border:1px solid var(--line);border-radius:6px;padding:2.6rem}
.quiz-progress{display:flex;gap:.5rem;margin-bottom:1.8rem}
.quiz-progress span{flex:1;height:3px;background:var(--line);border-radius:2px;transition:background-color var(--std) var(--ease-soft)}
.quiz-progress span.on{background:var(--brass)}
.quiz-card{--step:50ms;--shift:12px}
.quiz-card h3{font-size:1.7rem;margin-bottom:1.6rem;text-align:center}
.quiz-opts{display:flex;flex-direction:column;gap:.8rem}
.quiz-opts button{width:100%;background:rgba(123,158,196,.08);border:1px solid var(--line);color:var(--parch);padding:1rem 1.2rem;border-radius:3px;cursor:pointer;font-size:.95rem;text-align:left;transition:border-color var(--quick) var(--ease-soft),background-color var(--quick) var(--ease-soft),transform var(--quick) var(--ease-soft)}
.quiz-opts button:hover{border-color:var(--brass);background:rgba(201,164,92,.1);transform:translateX(4px)}
.quiz-reset{display:block;margin:1.6rem auto 0;background:none;border:none;color:var(--astral);font-size:.8rem;cursor:pointer;letter-spacing:.1em}
.reco{text-align:center}
.reco-label{font-size:.72rem;letter-spacing:.3em;text-transform:uppercase;color:var(--brass);margin-bottom:.6rem}
.reco h3{font-size:2.4rem;margin-bottom:1.4rem}
.reco-visual{height:200px;border-radius:4px;overflow:hidden;margin-bottom:1.4rem;border:1px solid var(--line)}
.reco p{color:var(--astral);line-height:1.7;margin-bottom:1.6rem}
.reco-actions{display:flex;gap:1rem;justify-content:center;flex-wrap:wrap}

/* booking */
.booking{padding:6rem 2.4rem;border-top:1px solid var(--line)}
.booking-grid{max-width:1000px;margin:0 auto;display:grid;grid-template-columns:1fr 1fr;gap:3.4rem;align-items:start}
.booking h2{font-size:clamp(2rem,4vw,3rem)}
.booking-form{display:flex;flex-direction:column;gap:1.1rem;background:rgba(19,24,58,.5);border:1px solid var(--line);padding:2.2rem;border-radius:6px}
.booking-form label{display:flex;flex-direction:column;gap:.4rem;font-size:.78rem;letter-spacing:.1em;text-transform:uppercase;color:var(--astral)}
.booking-form input,.booking-form select{background:var(--night);border:1px solid var(--line);color:#fff;padding:.8rem;border-radius:3px;font-family:'Inter';font-size:.95rem}
.booking-form input:focus,.booking-form select:focus{outline:none;border-color:var(--brass)}
.booking-note{font-size:.74rem;color:var(--astral);text-transform:none;letter-spacing:0;text-align:center}
.booking-done{background:rgba(19,24,58,.5);border:1px solid var(--brass);padding:2.6rem;border-radius:6px;text-align:center}
.booking-done .check{display:inline-flex;align-items:center;justify-content:center;width:54px;height:54px;border-radius:50%;background:var(--brass);color:#1a1408;font-size:1.6rem;margin-bottom:1rem}
.booking-done h3{font-size:1.8rem;margin-bottom:.8rem}
.booking-done p{color:var(--astral);line-height:1.7;margin-bottom:1.6rem}

/* footer */
.foot{padding:3.4rem 2.4rem;text-align:center;border-top:1px solid var(--line);background:var(--slate)}
.foot-brand{font-family:'Cormorant Garamond';font-size:1.4rem;color:#fff;margin-bottom:.8rem}
.foot p{color:var(--astral);font-size:.85rem;line-height:1.7}
.foot-credits{margin-top:.8rem;font-size:.78rem;opacity:.7}

/* modal */
.modal{position:fixed;inset:0;z-index:80;background:rgba(5,8,20,.8);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:1.4rem;animation:kindle .25s var(--ease-out)}
.modal-card{background:var(--slate);border:1px solid var(--line);border-radius:8px;max-width:560px;width:100%;overflow:hidden;position:relative;animation:pop .4s var(--ease-out)}
@keyframes pop{from{opacity:0;scale:.97}}
.modal-x{position:absolute;top:1rem;right:1rem;z-index:2;background:rgba(0,0,0,.4);border:none;color:#fff;width:34px;height:34px;border-radius:50%;cursor:pointer;font-size:.9rem}
.modal-visual{height:220px}
.modal-body{padding:2rem}
.modal-body h3{font-size:2rem;margin-bottom:.8rem}
.modal-body>p{color:var(--astral);line-height:1.7;margin-bottom:1.2rem}
.modal-high{list-style:none;margin-bottom:1.4rem}
.modal-high li{padding:.5rem 0 .5rem 1.4rem;position:relative;color:var(--parch);border-bottom:1px solid var(--line)}
.modal-high li:before{content:'◆';position:absolute;left:0;color:var(--brass);font-size:.7rem;top:.7rem}
.modal-meta{display:flex;gap:1.4rem;margin-bottom:1.6rem}
.modal-meta span{font-size:.8rem;color:var(--astral);letter-spacing:.06em}
.modal-meta span:first-child{color:var(--brass);font-family:'Cormorant Garamond';font-size:1.3rem}

/* chatbot */
.chat-fab{position:fixed;bottom:1.6rem;right:1.6rem;z-index:90;width:60px;height:60px;border-radius:50%;background:var(--brass);color:#1a1408;border:none;font-size:1.5rem;cursor:pointer;box-shadow:0 10px 30px rgba(201,164,92,.4);transition:transform var(--quick) var(--ease-soft)}
.chat-fab:hover{transform:scale(1.08)}
.chat-panel{position:fixed;bottom:5.6rem;right:1.6rem;z-index:90;width:360px;max-width:calc(100vw - 2rem);height:520px;max-height:calc(100vh - 8rem);background:var(--slate);border:1px solid var(--line);border-radius:12px;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 30px 70px rgba(0,0,0,.6);transform-origin:100% 100%;animation:pop .35s var(--ease-out)}
.chat-head{padding:1rem 1.2rem;background:var(--night);border-bottom:1px solid var(--line)}
.chat-head strong{font-family:'Cormorant Garamond';font-size:1.2rem;color:#fff}
.chat-status{color:#7bd49a;font-size:.7rem;margin-left:.6rem}
.chat-head small{display:block;color:var(--astral);font-size:.72rem;margin-top:.2rem}
.chat-body{flex:1;overflow-y:auto;padding:1.2rem;display:flex;flex-direction:column;gap:.8rem}
.bubble{--shift:8px;max-width:82%;padding:.7rem .9rem;border-radius:12px;font-size:.88rem;line-height:1.5}
.bubble.bot{background:rgba(123,158,196,.12);color:var(--parch);align-self:flex-start;border-bottom-left-radius:3px}
.bubble.user{background:var(--brass);color:#1a1408;align-self:flex-end;border-bottom-right-radius:3px}
.chat-quick{display:flex;gap:.4rem;padding:0 1rem .6rem;flex-wrap:wrap}
.chat-quick button{background:rgba(201,164,92,.1);border:1px solid var(--line);color:var(--brass);font-size:.74rem;padding:.4rem .7rem;border-radius:20px;cursor:pointer;transition:background-color var(--quick) var(--ease-soft),color var(--quick) var(--ease-soft)}
.chat-quick button:hover{background:var(--brass);color:#1a1408}
.chat-input{display:flex;gap:.5rem;padding:.9rem 1rem;border-top:1px solid var(--line);background:var(--night)}
.chat-input input{flex:1;background:var(--slate);border:1px solid var(--line);color:#fff;padding:.7rem;border-radius:20px;font-family:'Inter';font-size:.85rem}
.chat-input input:focus{outline:none;border-color:var(--brass)}
.chat-input button{background:var(--brass);color:#1a1408;border:none;width:40px;border-radius:50%;cursor:pointer;font-size:.9rem}

/* responsive */
@media(max-width:820px){
  .nav{padding:.9rem 1.2rem}
  .nav .brand{font-size:1.15rem}
  .nav nav button{padding:.4rem .55rem;font-size:.78rem}
  .agency-grid,.booking-grid{grid-template-columns:1fr;gap:2rem}
  .timeline-rail{left:18px}
  .dest-card,.dest-card.right{grid-template-columns:1fr;gap:1.2rem;padding-left:2.4rem}
  .dest-card .dest-visual,.dest-card.right .dest-visual{order:0}
  .dest-node{left:18px}
  .dest-node span{font-size:.74rem;padding:.2rem .5rem}
  .stats{flex-wrap:wrap;gap:1.4rem}
  .hero-coords{flex-wrap:wrap;gap:.6rem}
  .hero-coords button{border-right:none;padding:.4rem 0;flex:1 0 40%}
  .hero-stars{transform:none}
}

/* mouvement réduit : un simple fondu, aucun déplacement, aucune boucle */
@media (prefers-reduced-motion:reduce){
  :root,.hero,.quiz-card,.bubble{--shift:0px;--step:0ms;--std:.3s}
  .art *,.scroll-hint{animation:none!important}
  .modal-card,.chat-panel{animation-name:kindle}
  .hero-stars,.app button,.app button:hover,.app button:active{transform:none}
}
`;

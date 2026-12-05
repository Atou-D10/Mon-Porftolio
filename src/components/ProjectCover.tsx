import type { CSSProperties } from "react";
import type { ProjectCover as CoverKind } from "../content";

/**
 * Visuels générés en SVG pour les projets phares (aucune photo, poids quasi nul).
 * Les couleurs suivent le thème via les classes Tailwind (fill-data, fill-signal…).
 * Au survol de la carte (classe `group`), les éléments s'animent légèrement ;
 * les transitions sont coupées avec prefers-reduced-motion (voir index.css).
 */
export function ProjectCover({ kind }: { kind: CoverKind }) {
  return (
    <div aria-hidden="true" className="absolute inset-0">
      <div className="bg-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_85%)]" />
      <svg viewBox="0 0 400 250" className="absolute inset-0 size-full" preserveAspectRatio="xMidYMid meet">
        {kind === "survey" && <SurveyArt />}
        {kind === "realestate" && <RealEstateArt />}
        {kind === "ai" && <AiArt />}
        {kind === "vision" && <VisionArt />}
        {kind === "agent" && <AgentArt />}
        {kind === "churn" && <ChurnArt />}
      </svg>
    </div>
  );
}

/** Origine des transformations sur la boîte de l'élément SVG lui-même. */
const box = (origin: string, delay = 0): CSSProperties => ({
  transformBox: "fill-box",
  transformOrigin: origin,
  transitionDelay: `${delay}ms`,
});

const grow = "transition-transform duration-700 ease-out-expo";

/** Barres horizontales : une étude de facteurs (salaire, satisfaction…). */
function SurveyArt() {
  const bars = [0.82, 0.64, 0.92, 0.48, 0.71, 0.38];
  return (
    <g>
      <path d="M70 34 V218 H360" className="stroke-line-strong" strokeWidth="1" fill="none" />
      {bars.map((w, i) => {
        const y = 46 + i * 28;
        const highlight = i === 2;
        return (
          <g key={i}>
            <rect x="34" y={y + 5} width="26" height="6" rx="3" className="fill-fg/15" />
            <rect
              x="72"
              y={y}
              width={w * 270}
              height="16"
              rx="4"
              className={`${highlight ? "fill-signal" : "fill-data/70"} ${grow} group-hover:scale-x-[1.06]`}
              style={box("left", i * 40)}
            />
          </g>
        );
      })}
      {/* Moyenne */}
      <path d="M262 30 V222" className="stroke-fg/40" strokeWidth="1" strokeDasharray="3 4" />
    </g>
  );
}

/** Fenêtre d'application : tableau de bord d'agence avec cartes de biens. */
function RealEstateArt() {
  const cards = [
    [128, 70],
    [248, 70],
    [128, 150],
    [248, 150],
  ];
  return (
    <g>
      <rect x="40" y="24" width="320" height="202" rx="12" className="fill-elev stroke-line-strong" strokeWidth="1" />
      <path d="M40 48 H360" className="stroke-line-strong" strokeWidth="1" />
      {[58, 70, 82].map((x) => (
        <circle key={x} cx={x} cy="36" r="3.5" className="fill-fg/20" />
      ))}
      {/* Menu latéral */}
      {[66, 84, 102, 120].map((y, i) => (
        <rect key={y} x="54" y={y} width={i === 0 ? 50 : 40} height="7" rx="3.5" className={i === 0 ? "fill-signal" : "fill-fg/15"} />
      ))}
      {/* Cartes de biens */}
      {cards.map(([x, y], i) => (
        <g key={i} className={`${grow} group-hover:-translate-y-1`} style={box("center", i * 60)}>
          <rect x={x} y={y} width="100" height="66" rx="8" className="fill-bg stroke-line" strokeWidth="1" />
          <path d={`M${x + 14} ${y + 30} L${x + 30} ${y + 16} L${x + 46} ${y + 30} V${y + 44} H${x + 14} Z`} className="fill-data/60" />
          <rect x={x + 56} y={y + 18} width="32" height="6" rx="3" className="fill-fg/25" />
          <rect x={x + 56} y={y + 30} width="22" height="6" rx="3" className="fill-fg/15" />
          {/* Statut du bien, mis en avant sur une carte */}
          <rect x={x + 14} y={y + 52} width="40" height="6" rx="3" className={i === 1 ? "fill-signal" : "fill-fg/10"} />
        </g>
      ))}
    </g>
  );
}

/** Conversation avec un assistant : bulles et indicateur de saisie. */
function AiArt() {
  return (
    <g>
      {/* Message utilisateur */}
      <g className={`${grow} group-hover:-translate-x-1`} style={box("right")}>
        <rect x="190" y="38" width="170" height="40" rx="14" className="fill-signal" />
        <rect x="206" y="52" width="110" height="6" rx="3" className="fill-on-accent/70" />
        <rect x="206" y="63" width="70" height="6" rx="3" className="fill-on-accent/50" />
      </g>
      {/* Réponse du modèle */}
      <g className={`${grow} group-hover:translate-x-1`} style={box("left", 80)}>
        <circle cx="54" cy="112" r="12" className="fill-data/25 stroke-data" strokeWidth="1.5" />
        <path d="M54 105 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 z" className="fill-data" />
        <rect x="76" y="94" width="210" height="62" rx="14" className="fill-elev stroke-line-strong" strokeWidth="1" />
        <rect x="92" y="109" width="160" height="6" rx="3" className="fill-fg/30" />
        <rect x="92" y="121" width="178" height="6" rx="3" className="fill-fg/20" />
        <rect x="92" y="133" width="120" height="6" rx="3" className="fill-fg/20" />
      </g>
      {/* Saisie en cours */}
      <rect x="76" y="172" width="70" height="34" rx="14" className="fill-elev stroke-line-strong" strokeWidth="1" />
      {[96, 111, 126].map((x, i) => (
        <circle key={x} cx={x} cy="189" r="4" className="typing-dot fill-data" style={{ animationDelay: `${i * 160}ms` }} />
      ))}
    </g>
  );
}

/** Vue de rue : boîtes de détection, identifiants de suivi et ligne de comptage virtuelle. */
function VisionArt() {
  const boxes = [
    { x: 74, y: 96, w: 64, h: 40, id: "12", counted: true },
    { x: 182, y: 140, w: 40, h: 30, id: "07", counted: false },
    { x: 262, y: 70, w: 70, h: 44, id: "31", counted: false },
  ];
  return (
    <g>
      {/* Chaussée en perspective */}
      <path d="M40 222 L150 30 H250 L360 222 Z" className="fill-fg/[0.04] stroke-line-strong" strokeWidth="1" />
      <path d="M200 40 V214" className="stroke-fg/25" strokeWidth="2" strokeDasharray="10 12" />
      {/* Ligne de comptage */}
      <path d="M52 158 H348" className="stroke-signal" strokeWidth="2" />
      <rect x="296" y="164" width="52" height="16" rx="8" className="fill-signal" />
      <rect x="306" y="169.5" width="32" height="5" rx="2.5" className="fill-on-accent/70" />
      {/* Objets détectés */}
      {boxes.map((b, i) => (
        <g key={b.id} className={`${grow} group-hover:translate-y-1`} style={box("center", i * 70)}>
          <rect
            x={b.x}
            y={b.y}
            width={b.w}
            height={b.h}
            rx="4"
            fill="none"
            className={b.counted ? "stroke-signal" : "stroke-data"}
            strokeWidth="1.5"
          />
          <rect x={b.x} y={b.y - 12} width="26" height="11" rx="3" className={b.counted ? "fill-signal" : "fill-data"} />
          <circle cx={b.x + b.w / 2} cy={b.y + b.h / 2} r="2.5" className={b.counted ? "fill-signal" : "fill-data"} />
        </g>
      ))}
      {/* Barres du graphique par minute */}
      {[0.5, 0.8, 0.65, 0.35].map((v, i) => (
        <rect key={i} x={60 + i * 14} y={210 - v * 34} width="9" height={v * 34} rx="2" className="fill-data/60" />
      ))}
    </g>
  );
}

/** Agent outillé : un email entre, l'agent consulte ses outils, un créneau est réservé après validation humaine. */
function AgentArt() {
  const tools = [70, 106, 142];
  return (
    <g>
      {/* Liaisons */}
      <path d="M112 125 H150" className="stroke-line-strong" strokeWidth="1.5" strokeDasharray="4 4" />
      {tools.map((y) => (
        <path key={y} d={`M214 125 C232 125 232 ${y + 9} 250 ${y + 9}`} className="stroke-line-strong" strokeWidth="1" fill="none" />
      ))}
      {/* Email entrant */}
      <g className={`${grow} group-hover:translate-x-1`} style={box("center")}>
        <rect x="40" y="102" width="72" height="46" rx="6" className="fill-elev stroke-line-strong" strokeWidth="1" />
        <path d="M42 105 L76 128 L110 105" className="stroke-fg/40" strokeWidth="1.5" fill="none" />
      </g>
      {/* Agent */}
      <circle cx="182" cy="125" r="32" className="fill-data/15 stroke-data" strokeWidth="1.5" />
      <path d="M182 111 l3.5 8.5 8.5 3.5 -8.5 3.5 -3.5 8.5 -3.5 -8.5 -8.5 -3.5 8.5 -3.5 z" className="fill-data" />
      {/* Outils : catalogue, agenda, messagerie */}
      {tools.map((y, i) => (
        <g key={y} className={`${grow} group-hover:-translate-x-1`} style={box("left", i * 60)}>
          <rect x="250" y={y} width="56" height="18" rx="9" className="fill-elev stroke-line" strokeWidth="1" />
          <rect x="262" y={y + 6} width={i === 1 ? 32 : 24} height="6" rx="3" className={i === 1 ? "fill-data" : "fill-fg/25"} />
        </g>
      ))}
      {/* Agenda : créneau réservé */}
      <g>
        <rect x="250" y="172" width="110" height="52" rx="6" className="fill-elev stroke-line-strong" strokeWidth="1" />
        {[0, 1, 2, 3, 4].map((c) =>
          [0, 1].map((r) => (
            <rect
              key={`${c}-${r}`}
              x={258 + c * 20}
              y={182 + r * 18}
              width="14"
              height="12"
              rx="2"
              className={c === 2 && r === 1 ? "fill-signal" : "fill-fg/10"}
            />
          )),
        )}
      </g>
      {/* Validation du conseiller */}
      <g className={`${grow} group-hover:scale-110`} style={box("center", 120)}>
        <circle cx="352" cy="62" r="16" className="fill-signal" />
        <path d="M344 62 l6 6 10 -11" className="stroke-on-accent" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </g>
  );
}

/**
 * Churn : anneau de la part de départs (26,5 %) et taux de départ par type de contrat
 * (mensuel 42,7 %, un an 11,3 %, deux ans 2,8 %), aux proportions réelles du jeu de données.
 */
function ChurnArt() {
  const r = 52;
  const c = 2 * Math.PI * r;
  const bars = [0.427, 0.113, 0.028];
  return (
    <g>
      {/* Anneau : 26,5 % de départs */}
      <circle cx="110" cy="125" r={r} fill="none" className="stroke-fg/10" strokeWidth="16" />
      <circle
        cx="110"
        cy="125"
        r={r}
        fill="none"
        className="stroke-signal"
        strokeWidth="16"
        strokeDasharray={`${c * 0.265} ${c}`}
        transform="rotate(-90 110 125)"
      />
      <rect x="88" y="119" width="44" height="6" rx="3" className="fill-fg/30" />
      <rect x="96" y="130" width="28" height="5" rx="2.5" className="fill-fg/15" />
      {/* Taux de départ par contrat */}
      <path d="M206 206 H366" className="stroke-line-strong" strokeWidth="1" />
      {bars.map((v, i) => {
        const h = (v / 0.427) * 140;
        return (
          <g key={i}>
            <rect
              x={222 + i * 48}
              y={206 - h}
              width="30"
              height={h}
              rx="4"
              className={`${i === 0 ? "fill-signal" : "fill-data/70"} ${grow} group-hover:scale-y-[1.04]`}
              style={box("bottom", i * 60)}
            />
            <rect x={225 + i * 48} y="214" width="24" height="5" rx="2.5" className="fill-fg/20" />
          </g>
        );
      })}
    </g>
  );
}

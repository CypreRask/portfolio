import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import type { CaseSlug, Lang } from '@/data/vitrineData';

const BASE = import.meta.env.BASE_URL;

type Target = { case: CaseSlug } | { anchor: string };

interface Zone {
  id: string;
  label: { fr: string; en: string };
  hint: { fr: string; en: string };
  target: Target;
  /** gauche, haut, largeur, hauteur, en % de la scène */
  box: [number, number, number, number];
}

const zones: Zone[] = [
  {
    id: 'compost',
    label: { fr: 'Le compost', en: 'The compost' },
    hint: { fr: 'Humuscope', en: 'Humuscope' },
    target: { case: 'humuscope' },
    box: [13.5, 38, 15.5, 35],
  },
  {
    id: 'ruche',
    label: { fr: 'La ruche', en: 'The beehive' },
    hint: { fr: 'SmartHive et insectes', en: 'SmartHive and insects' },
    target: { case: 'insect-vision' },
    box: [37, 45, 15.5, 28],
  },
  {
    id: 'ordi',
    label: { fr: 'L’ordinateur', en: 'The computer' },
    hint: { fr: 'Noépora', en: 'Noépora' },
    target: { case: 'noepora' },
    box: [55, 23, 21, 22],
  },
  {
    id: 'atelier',
    label: { fr: 'L’atelier', en: 'The workshop' },
    hint: { fr: 'Sismographe', en: 'Seismograph' },
    target: { anchor: '#sismographe' },
    box: [55, 48, 21, 25],
  },
  {
    id: 'labo',
    label: { fr: 'Le labo', en: 'The lab' },
    hint: { fr: 'Neurone en 3D', en: '3D neuron' },
    target: { anchor: '#neurone' },
    box: [80, 48, 17.5, 25],
  },
];

interface UniversProps {
  lang: Lang;
  onCase: (slug: CaseSlug) => void;
  onAnchor: (href: string) => void;
}

export function Univers({ lang, onCase, onAnchor }: UniversProps) {
  const [playing, setPlaying] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [active, setActive] = useState<string | null>(null);

  const go = (target: Target) =>
    'case' in target ? onCase(target.case) : onAnchor(target.anchor);

  return (
    <div>
      <div className="relative border-2 border-border rounded-[3px] overflow-hidden">
        <img
          src={`${BASE}images/${playing ? 'univers.webp' : 'univers-fixe.webp'}`}
          width={1280}
          height={600}
          fetchPriority="high"
          alt={
            lang === 'fr'
              ? 'Scène en pixel art : un barbu passe du compost à la ruche, puis à l’atelier d’électronique, au labo de biologie et à l’ordinateur, du matin à la nuit'
              : 'Pixel-art scene: a bearded man moves from the compost to the beehive, then the electronics workshop, the biology lab and the computer, from morning to night'
          }
          className="pixel block w-full h-auto"
        />
        {zones.map((z) => (
          <button
            key={z.id}
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            onClick={() => go(z.target)}
            onMouseEnter={() => setActive(z.id)}
            onMouseLeave={() => setActive(null)}
            style={{ left: `${z.box[0]}%`, top: `${z.box[1]}%`, width: `${z.box[2]}%`, height: `${z.box[3]}%` }}
            className={`absolute border-2 transition-colors ${
              active === z.id ? 'border-[#c6ff4a]' : 'border-transparent'
            }`}
          >
            {active === z.id && (
              <span className="absolute left-[-2px] bottom-full bg-[#c6ff4a] text-[#181425] font-pixel text-sm leading-none px-2 py-1 whitespace-nowrap">
                {z.hint[lang]}
              </span>
            )}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={
            playing
              ? lang === 'fr' ? 'Mettre l’animation en pause' : 'Pause animation'
              : lang === 'fr' ? 'Lancer l’animation' : 'Play animation'
          }
          className="absolute bottom-2 right-2 w-11 h-11 flex items-center justify-center rounded-[3px] bg-[#181425]/80 text-white hover:bg-[#181425] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          {playing ? <Pause className="w-4 h-4" aria-hidden="true" /> : <Play className="w-4 h-4" aria-hidden="true" />}
        </button>
      </div>

      <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 mt-3">
        {zones.map((z) => (
          <li key={z.id}>
            <button
              type="button"
              onClick={() => go(z.target)}
              onMouseEnter={() => setActive(z.id)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(z.id)}
              onBlur={() => setActive(null)}
              className="w-full h-full min-h-[44px] text-left px-3 py-2 rounded-[3px] border-2 border-border bg-card hover:border-primary focus-visible:outline-none focus-visible:border-primary transition-colors"
            >
              <span className="block font-pixel text-base leading-tight">{z.label[lang]}</span>
              <span className="block text-xs text-muted-foreground">{z.hint[lang]}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

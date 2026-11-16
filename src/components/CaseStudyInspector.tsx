import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Copy, ExternalLink, Github } from 'lucide-react';
import { caseStudies, uiCopy, type CaseStudy, type Lang } from '@/data/portfolioData';

interface CaseStudyInspectorProps {
  study: CaseStudy;
  lang: Lang;
  onBack: () => void;
  onSelectCase: (slug: CaseStudy['slug']) => void;
}

type LayerTab = 'all' | 'synthesis' | 'architecture' | 'limits';

export function CaseStudyInspector({ study, lang, onBack, onSelectCase }: CaseStudyInspectorProps) {
  const copy = uiCopy[lang].sections;
  const [layer, setLayer] = useState<LayerTab>('all');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onBack();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onBack]);

  const handleCopy = async () => {
    try {
      const shareUrl = new URL(window.location.href);
      shareUrl.searchParams.set('case', study.slug);
      shareUrl.searchParams.set('lang', lang);
      await navigator.clipboard.writeText(shareUrl.toString());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const q = study.questions;
  const ql = copy.questionLabels;

  const groups: Record<'synthesis' | 'architecture' | 'limits', { label: string; text: string }[]> = {
    synthesis: [
      { label: ql.problem, text: q.problem[lang] },
      { label: ql.context, text: q.context[lang] },
      { label: ql.role, text: q.role[lang] },
      { label: ql.working, text: q.working[lang] },
    ],
    architecture: [
      { label: ql.alternatives, text: q.alternatives[lang] },
      { label: ql.decisions, text: q.decisions[lang] },
      { label: ql.built, text: q.built[lang] },
      { label: ql.tested, text: q.tested[lang] },
    ],
    limits: [
      { label: ql.difficulties, text: q.difficulties[lang] },
      { label: ql.limits, text: q.limits[lang] },
    ],
  };

  const visibleRows =
    layer === 'all'
      ? [...groups.synthesis, ...groups.architecture, ...groups.limits]
      : groups[layer];

  return (
    <article className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-20">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 min-h-[44px] px-3.5 py-2 rounded-lg bench-panel text-sm font-medium hover:border-[hsl(var(--signal))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--signal))] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          {copy.backToPortfolio}
        </button>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-2 min-h-[44px] px-3.5 py-2 rounded-lg bench-panel text-sm font-medium hover:border-[hsl(var(--signal))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--signal))] transition-colors"
        >
          {copied ? (
            <Check className="w-4 h-4 text-[hsl(var(--signal))]" aria-hidden="true" />
          ) : (
            <Copy className="w-4 h-4" aria-hidden="true" />
          )}
          {copied ? copy.copiedLink : copy.copyLink}
        </button>
      </div>

      {/* Header block */}
      <header className="bench-panel rounded-xl p-6 sm:p-8 mb-8">
        <div className="flex flex-wrap items-center gap-2.5 mb-3">
          <span className="font-mono-bench text-xs px-2.5 py-1 rounded bg-[hsl(var(--signal-soft))] text-[hsl(var(--signal))] font-medium">
            {study.statusLabel[lang]}
          </span>
          <span className="font-mono-bench text-xs text-[hsl(var(--bench-muted))]">
            {study.contextTag[lang]}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
          {study.title[lang]}
        </h1>
        <p className="text-base sm:text-lg text-[hsl(var(--bench-muted))] max-w-3xl mb-6">
          {study.subtitle[lang]}
        </p>

        {/* System Pipeline Diagram */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-4 border-t border-[hsl(var(--bench-line))]">
          {study.pipelineSteps.map((step, i) => (
            <div key={step.label.fr} className="bench-inset rounded-lg p-3.5 relative min-w-0">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-mono-bench text-xs font-medium text-[hsl(var(--signal))]">
                  {step.label[lang]}
                </span>
                {i < study.pipelineSteps.length - 1 && (
                  <ArrowRight className="hidden lg:block w-3.5 h-3.5 text-[hsl(var(--bench-muted))]" aria-hidden="true" />
                )}
              </div>
              <p className="text-xs text-[hsl(var(--bench-muted))] leading-relaxed break-words">
                {step.detail[lang]}
              </p>
            </div>
          ))}
        </div>

        {study.links.length > 0 && (
          <div className="flex flex-wrap gap-3 mt-6">
            {study.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg bg-[hsl(var(--signal))] text-slate-950 font-medium text-sm hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[hsl(var(--signal))] transition-opacity"
              >
                {link.kind === 'github' ? (
                  <Github className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                )}
                {link.label[lang]}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* Visuals & Measured Evidence */}
      <section aria-label={lang === 'fr' ? 'Preuves visuelles et mesures' : 'Visuals and measurements'} className="grid lg:grid-cols-12 gap-5 mb-10">
        <div className="lg:col-span-8 grid sm:grid-cols-2 gap-4">
          <figure className={`bench-panel rounded-xl overflow-hidden ${study.gallery.length === 0 ? 'sm:col-span-2' : ''}`}>
            <img
              src={study.coverImage.src}
              width={study.coverImage.width}
              height={study.coverImage.height}
              alt={study.coverImage.alt[lang]}
              className="w-full h-64 object-cover bg-black/10"
            />
            <figcaption className="p-3 text-xs text-[hsl(var(--bench-muted))] border-t border-[hsl(var(--bench-line))]">
              {study.coverImage.caption[lang]}
            </figcaption>
          </figure>

          {study.gallery.map((img) => (
            <figure key={img.src} className="bench-panel rounded-xl overflow-hidden">
              <img
                src={img.src}
                width={img.width}
                height={img.height}
                loading="lazy"
                alt={img.alt[lang]}
                className="w-full h-64 object-cover bg-black/10"
              />
              <figcaption className="p-3 text-xs text-[hsl(var(--bench-muted))] border-t border-[hsl(var(--bench-line))]">
                {img.caption[lang]}
              </figcaption>
            </figure>
          ))}
        </div>

        <aside className="lg:col-span-4 space-y-4">
          {study.metrics.map((metric) => (
            <div key={metric.label.fr} className="bench-panel rounded-xl p-4">
              <div className="font-mono-bench text-xs text-[hsl(var(--bench-muted))]">
                {metric.label[lang]}
              </div>
              <div className="font-mono-bench text-base font-medium text-[hsl(var(--amber))] mt-1 mb-1.5">
                {metric.value}
              </div>
              <p className="text-xs text-[hsl(var(--bench-muted))] leading-relaxed">
                {metric.caveat[lang]}
              </p>
            </div>
          ))}

          <div className="bench-panel rounded-xl p-4">
            <div className="font-mono-bench text-xs text-[hsl(var(--bench-muted))] mb-2">
              {lang === 'fr' ? 'Composants' : 'Stack'}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {study.stack.map((item) => (
                <span key={item} className="font-mono-bench text-xs px-2 py-0.5 rounded bench-inset">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </section>

      {/* 10-question spec table */}
      <section aria-label={lang === 'fr' ? 'Fiche technique en 10 points' : '10-point technical record'}>
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <h2 className="text-2xl font-bold">
            {lang === 'fr' ? 'Protocole et bilan (10 points)' : 'Protocol and findings (10 points)'}
          </h2>

          <div role="tablist" aria-label={lang === 'fr' ? 'Filtrer les questions' : 'Filter questions'} className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'all', label: lang === 'fr' ? 'Tout afficher (10)' : 'Show all (10)' },
                { id: 'synthesis', label: copy.caseLevels.synthesis },
                { id: 'architecture', label: copy.caseLevels.architecture },
                { id: 'limits', label: copy.caseLevels.limits },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={layer === tab.id}
                type="button"
                onClick={() => setLayer(tab.id)}
                className={`min-h-[44px] px-3 py-2 rounded-lg font-mono-bench text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--signal))] ${
                  layer === tab.id
                    ? 'bg-[hsl(var(--signal))] text-slate-950'
                    : 'bench-panel text-[hsl(var(--bench-muted))] hover:text-[hsl(var(--bench-ink))]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {visibleRows.map((row) => (
            <div key={row.label} className="bench-panel rounded-xl p-5">
              <h3 className="font-mono-bench text-xs font-medium text-[hsl(var(--signal))] mb-2">
                {row.label}
              </h3>
              <p className="text-sm text-[hsl(var(--bench-ink))] leading-relaxed">
                {row.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Other cases */}
      <nav aria-label={lang === 'fr' ? 'Autres études de cas' : 'Other case studies'} className="mt-12 pt-8 border-t border-[hsl(var(--bench-line))]">
        <div className="grid sm:grid-cols-2 gap-4">
          {caseStudies
            .filter((c) => c.slug !== study.slug)
            .map((other) => (
              <button
                key={other.slug}
                type="button"
                onClick={() => onSelectCase(other.slug)}
                className="text-left bench-panel rounded-xl p-4 hover:border-[hsl(var(--signal))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--signal))] transition-colors"
              >
                <div className="font-mono-bench text-xs text-[hsl(var(--signal))] mb-1">
                  {other.statusLabel[lang]}
                </div>
                <div className="font-display font-semibold text-base">{other.title[lang]}</div>
                <div className="text-xs text-[hsl(var(--bench-muted))] mt-1 line-clamp-2">
                  {other.subtitle[lang]}
                </div>
              </button>
            ))}
        </div>
      </nav>
    </article>
  );
}

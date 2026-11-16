import { useEffect, useState } from 'react';
import { ArrowLeft, Check, Copy, ExternalLink, Github } from 'lucide-react';
import { caseStudies, uiCopy, type CaseStudy, type Lang } from '@/data/portfolioData';

interface CaseStudyPageProps {
  study: CaseStudy;
  lang: Lang;
  onBack: () => void;
  onSelectCase: (slug: CaseStudy['slug']) => void;
}

type ReadingLevel = 'synthesis' | 'architecture' | 'limits';

export function CaseStudyPage({ study, lang, onBack, onSelectCase }: CaseStudyPageProps) {
  const copy = uiCopy[lang].sections;
  const [level, setLevel] = useState<ReadingLevel>('synthesis');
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

  const handleCopyLink = async () => {
    try {
      const shareUrl = new URL(window.location.href);
      shareUrl.searchParams.set('case', study.slug);
      shareUrl.searchParams.set('lang', lang);
      await navigator.clipboard.writeText(shareUrl.toString());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  const q = study.questions;
  const labels = copy.questionLabels;

  const synthesisQuestions = [
    { label: labels.problem, text: q.problem[lang] },
    { label: labels.context, text: q.context[lang] },
    { label: labels.role, text: q.role[lang] },
    { label: labels.working, text: q.working[lang] },
  ];

  const architectureQuestions = [
    { label: labels.alternatives, text: q.alternatives[lang] },
    { label: labels.decisions, text: q.decisions[lang] },
    { label: labels.built, text: q.built[lang] },
    { label: labels.tested, text: q.tested[lang] },
  ];

  const limitsQuestions = [
    { label: labels.difficulties, text: q.difficulties[lang] },
    { label: labels.limits, text: q.limits[lang] },
  ];

  const activeQuestions =
    level === 'synthesis'
      ? synthesisQuestions
      : level === 'architecture'
      ? architectureQuestions
      : limitsQuestions;

  return (
    <article className="max-w-5xl mx-auto px-4 sm:px-6 pt-24 pb-20">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 min-h-[44px] px-3 py-2 rounded-lg paper-card text-sm font-medium hover:border-[hsl(var(--accent-bio))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--accent-bio))] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          {copy.backToPortfolio}
        </button>

        <button
          type="button"
          onClick={handleCopyLink}
          className="inline-flex items-center gap-2 min-h-[44px] px-3.5 py-2 rounded-lg paper-card text-sm font-medium hover:border-[hsl(var(--accent-bio))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--accent-bio))] transition-colors"
        >
          {copied ? (
            <Check className="w-4 h-4 text-[hsl(var(--accent-bio))]" aria-hidden="true" />
          ) : (
            <Copy className="w-4 h-4" aria-hidden="true" />
          )}
          {copied ? copy.copiedLink : copy.copyLink}
        </button>
      </div>

      <header className="mb-10">
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="font-mono-tech text-xs px-2.5 py-1 rounded bg-[hsl(var(--accent-bio-soft))] text-[hsl(var(--accent-bio))] font-medium">
            {study.statusLabel[lang]}
          </span>
          <span className="font-mono-tech text-xs text-[hsl(var(--ink-muted))]">
            {study.contextTag[lang]}
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-medium tracking-tight mb-4">
          {study.title[lang]}
        </h1>
        <p className="text-lg sm:text-xl text-[hsl(var(--ink-muted))] max-w-3xl leading-relaxed">
          {study.subtitle[lang]}
        </p>

        {study.links.length > 0 && (
          <div className="flex flex-wrap gap-3 mt-6">
            {study.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg bg-[hsl(var(--accent-bio))] text-white text-sm font-medium hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[hsl(var(--accent-bio))] transition-opacity"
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

      {/* Cover & Gallery */}
      <section aria-label={lang === 'fr' ? 'Captures et matériel' : 'Screenshots and hardware'} className="mb-12">
        <div className="grid lg:grid-cols-12 gap-5 items-start">
          <figure className="lg:col-span-7 paper-card rounded-xl overflow-hidden">
            <img
              src={study.coverImage.src}
              width={study.coverImage.width}
              height={study.coverImage.height}
              alt={study.coverImage.alt[lang]}
              className="w-full h-auto max-h-[420px] object-cover bg-black/5"
            />
            <figcaption className="p-3.5 text-xs text-[hsl(var(--ink-muted))] border-t border-[hsl(var(--border-col))]">
              {study.coverImage.caption[lang]}
            </figcaption>
          </figure>

          <div className="lg:col-span-5 grid gap-4">
            {study.metrics.map((metric) => (
              <div key={metric.label.fr} className="paper-card rounded-xl p-4">
                <div className="font-mono-tech text-xs text-[hsl(var(--ink-muted))] mb-1">
                  {metric.label[lang]}
                </div>
                <div className="text-lg font-semibold text-[hsl(var(--ink))] mb-1.5">
                  {metric.value}
                </div>
                <p className="text-xs text-[hsl(var(--ink-muted))] leading-relaxed">
                  {metric.caveat[lang]}
                </p>
              </div>
            ))}

            <div className="paper-muted rounded-xl p-4">
              <div className="font-mono-tech text-xs text-[hsl(var(--ink-muted))] mb-2">
                {lang === 'fr' ? 'Éléments techniques' : 'Technical stack'}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {study.stack.map((item) => (
                  <span
                    key={item}
                    className="font-mono-tech text-xs px-2 py-0.5 rounded paper-card text-[hsl(var(--ink))]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {study.gallery.length > 0 && (
          <div className="grid sm:grid-cols-2 gap-5 mt-5">
            {study.gallery.map((img) => (
              <figure key={img.src} className="paper-card rounded-xl overflow-hidden">
                <img
                  src={img.src}
                  width={img.width}
                  height={img.height}
                  loading="lazy"
                  alt={img.alt[lang]}
                  className="w-full h-64 object-cover bg-black/5"
                />
                <figcaption className="p-3 text-xs text-[hsl(var(--ink-muted))] border-t border-[hsl(var(--border-col))]">
                  {img.caption[lang]}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </section>

      {/* Pipeline */}
      <section className="mb-12" aria-label={lang === 'fr' ? 'Chaîne technique' : 'Technical pipeline'}>
        <h2 className="text-2xl font-medium mb-4">
          {lang === 'fr' ? 'Chaîne mise en œuvre' : 'Implemented pipeline'}
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {study.pipelineSteps.map((step) => (
            <div key={step.label.fr} className="paper-card rounded-xl p-4">
              <div className="font-mono-tech text-xs font-medium text-[hsl(var(--accent-inst))] mb-1.5">
                {step.label[lang]}
              </div>
              <p className="text-sm text-[hsl(var(--ink-muted))] leading-relaxed">
                {step.detail[lang]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Multi-level reader */}
      <section aria-label={lang === 'fr' ? 'Analyse en 10 points' : '10-point technical breakdown'}>
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-[hsl(var(--border-col))]">
          <h2 className="text-2xl font-medium">
            {lang === 'fr' ? 'Analyse détaillée' : 'Detailed breakdown'}
          </h2>

          <div role="tablist" aria-label={lang === 'fr' ? 'Niveau de lecture' : 'Reading level'} className="flex flex-wrap gap-2">
            {(
              [
                { id: 'synthesis', label: copy.caseLevels.synthesis },
                { id: 'architecture', label: copy.caseLevels.architecture },
                { id: 'limits', label: copy.caseLevels.limits },
              ] as const
            ).map((tab) => {
              const active = level === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setLevel(tab.id)}
                  className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--accent-bio))] ${
                    active
                      ? 'bg-[hsl(var(--ink))] text-[hsl(var(--bg))]'
                      : 'paper-card text-[hsl(var(--ink-muted))] hover:text-[hsl(var(--ink))]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-4 mb-10">
          {activeQuestions.map((item) => (
            <div key={item.label} className="paper-card rounded-xl p-5 sm:p-6">
              <h3 className="text-lg font-medium mb-2 text-[hsl(var(--ink))]">{item.label}</h3>
              <p className="text-[15px] text-[hsl(var(--ink-muted))] leading-relaxed max-w-[72ch]">
                {item.text}
              </p>
            </div>
          ))}
        </div>

        <details className="paper-muted rounded-xl p-5">
          <summary className="cursor-pointer font-medium text-sm text-[hsl(var(--ink))] min-h-[36px] flex items-center">
            {lang === 'fr'
              ? 'Afficher les 10 questions sur une seule page'
              : 'Show all 10 questions on one page'}
          </summary>
          <div className="grid gap-4 mt-5">
            {[...synthesisQuestions, ...architectureQuestions, ...limitsQuestions].map((item) => (
              <div key={item.label} className="paper-card rounded-lg p-4">
                <h4 className="font-semibold text-sm mb-1">{item.label}</h4>
                <p className="text-sm text-[hsl(var(--ink-muted))] leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </details>
      </section>

      {/* Other case studies switcher */}
      <nav aria-label={lang === 'fr' ? 'Autres études de cas' : 'Other case studies'} className="mt-14 pt-8 border-t border-[hsl(var(--border-col))]">
        <div className="text-sm font-medium text-[hsl(var(--ink-muted))] mb-3">
          {lang === 'fr' ? 'Consulter une autre étude de cas' : 'Explore another case study'}
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {caseStudies
            .filter((c) => c.slug !== study.slug)
            .map((other) => (
              <button
                key={other.slug}
                type="button"
                onClick={() => onSelectCase(other.slug)}
                className="text-left paper-card rounded-xl p-4 hover:border-[hsl(var(--accent-bio))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--accent-bio))] transition-colors"
              >
                <div className="font-mono-tech text-xs text-[hsl(var(--accent-bio))] mb-1">
                  {other.statusLabel[lang]}
                </div>
                <div className="font-editorial text-lg font-medium">{other.title[lang]}</div>
                <div className="text-xs text-[hsl(var(--ink-muted))] mt-1 line-clamp-2">
                  {other.subtitle[lang]}
                </div>
              </button>
            ))}
        </div>
      </nav>
    </article>
  );
}

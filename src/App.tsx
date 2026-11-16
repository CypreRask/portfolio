import { useState } from 'react';
import {
  ArrowRight,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import {
  caseStudies,
  contactInfo,
  methodGroups,
  secondaryProjects,
  timeline,
  uiCopy,
  type CaseSlug,
  type SecondaryProject,
} from '@/data/portfolioData';
import { usePortfolioState } from '@/hooks/usePortfolioState';
import { CaseStudyInspector } from '@/components/CaseStudyInspector';

type DomainFilter = 'all' | SecondaryProject['domain'];

export function App() {
  const { lang, setLang, activeCase, openCase, closeCase, theme, toggleTheme } =
    usePortfolioState('dark');
  const [benchSlug, setBenchSlug] = useState<CaseSlug>('humuscope');
  const [filter, setFilter] = useState<DomainFilter>('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const t = uiCopy[lang];
  const activeStudy = activeCase ? caseStudies.find((c) => c.slug === activeCase) ?? null : null;
  const benchStudy = caseStudies.find((c) => c.slug === benchSlug) ?? caseStudies[0];

  const filteredSecondary =
    filter === 'all'
      ? secondaryProjects
      : secondaryProjects.filter((p) => p.domain === filter);

  const navLinks = [
    { href: '#workbench', label: lang === 'fr' ? 'Banc d’essai' : 'Workbench' },
    { href: '#cases', label: t.nav.cases },
    { href: '#projects', label: t.nav.projects },
    { href: '#methods', label: t.nav.methods },
    { href: '#background', label: t.nav.background },
    { href: '#contact', label: t.nav.contact },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    if (activeStudy) {
      closeCase();
      window.setTimeout(() => {
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bench-grid-bg">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[hsl(var(--signal))] focus:text-slate-950 focus:text-sm focus:font-semibold"
      >
        {t.skipToContent}
      </a>

      <header className="sticky top-0 z-40 border-b border-[hsl(var(--bench-line))] bg-[hsl(var(--bench-bg))/0.92] backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a
            href="#workbench"
            onClick={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              if (activeStudy) closeCase();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--signal))] rounded px-1"
          >
            <span className="hidden sm:inline-block font-mono-bench text-xs px-2 py-0.5 rounded bg-[hsl(var(--signal-soft))] text-[hsl(var(--signal))] font-medium">
              MS
            </span>
            <span className="font-display text-sm sm:text-base font-semibold tracking-tight whitespace-nowrap">
              Mathis Steinmann
            </span>
          </a>

          <nav aria-label={lang === 'fr' ? 'Navigation principale' : 'Main navigation'} className="hidden lg:flex items-center gap-1">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="px-3 py-2 text-sm text-[hsl(var(--bench-muted))] hover:text-[hsl(var(--bench-ink))] rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--signal))] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div
              role="group"
              aria-label={lang === 'fr' ? 'Choix de la langue' : 'Language selector'}
              className="inline-flex rounded-lg bench-panel p-0.5"
            >
              {(['fr', 'en'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  aria-pressed={lang === code}
                  className={`min-w-[38px] min-h-[36px] px-2 rounded-md font-mono-bench text-xs font-medium uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--signal))] ${
                    lang === code
                      ? 'bg-[hsl(var(--signal))] text-slate-950'
                      : 'text-[hsl(var(--bench-muted))] hover:text-[hsl(var(--bench-ink))]'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === 'dark'
                  ? lang === 'fr'
                    ? 'Passer en thème clair'
                    : 'Switch to light theme'
                  : lang === 'fr'
                  ? 'Passer en thème sombre'
                  : 'Switch to dark theme'
              }
              className="min-w-[44px] min-h-[44px] rounded-lg bench-panel flex items-center justify-center text-[hsl(var(--bench-muted))] hover:text-[hsl(var(--bench-ink))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--signal))] transition-colors"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={lang === 'fr' ? 'Ouvrir le menu' : 'Toggle menu'}
              className="lg:hidden min-w-[44px] min-h-[44px] rounded-lg bench-panel flex items-center justify-center text-[hsl(var(--bench-ink))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--signal))]"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[hsl(var(--bench-line))] bg-[hsl(var(--bench-panel))] px-4 py-3 space-y-1">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="block min-h-[44px] flex items-center px-3 rounded-lg text-sm font-medium hover:bg-[hsl(var(--bench-inset))]"
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </header>

      <main id="main-content" className="flex-1">
        {activeStudy ? (
          <CaseStudyInspector
            key={activeStudy.slug}
            study={activeStudy}
            lang={lang}
            onBack={closeCase}
            onSelectCase={openCase}
          />
        ) : (
          <>
            {/* Hero + Interactive System Workbench */}
            <section id="workbench" className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-16 border-b border-[hsl(var(--bench-line))]">
              <div className="grid lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 space-y-5">
                  <div className="inline-block font-mono-bench text-xs px-2.5 py-1 rounded bg-[hsl(var(--signal-soft))] text-[hsl(var(--signal))] font-medium">
                    {t.hero.eyebrow}
                  </div>
                  <p className="font-mono-bench text-xs text-[hsl(var(--bench-muted))]">
                    {t.hero.roleNote}
                  </p>
                  <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08]">
                    {t.hero.headline}
                  </h1>
                  <p className="text-sm sm:text-base text-[hsl(var(--bench-muted))] leading-relaxed">
                    {t.hero.lead}
                  </p>
                  <div className="flex flex-wrap gap-2.5 pt-1">
                    <a
                      href="#cases"
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick('#cases');
                      }}
                      className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg bg-[hsl(var(--signal))] text-slate-950 font-semibold text-sm hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[hsl(var(--signal))] transition-opacity"
                    >
                      {t.hero.primaryCta}
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                    <a
                      href={contactInfo.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg bench-panel text-sm font-medium hover:border-[hsl(var(--signal))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--signal))] transition-colors"
                    >
                      <Github className="w-4 h-4" aria-hidden="true" />
                      GitHub
                    </a>
                    <a
                      href={contactInfo.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg bench-panel text-sm font-medium hover:border-[hsl(var(--signal))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--signal))] transition-colors"
                    >
                      <Linkedin className="w-4 h-4" aria-hidden="true" />
                      LinkedIn
                    </a>
                  </div>
                </div>

                {/* Interactive System Inspector Panel */}
                <div className="lg:col-span-7 bench-panel rounded-xl overflow-hidden">
                  <div className="px-4 py-3 border-b border-[hsl(var(--bench-line))] flex flex-wrap items-center justify-between gap-2 bg-[hsl(var(--bench-inset))]">
                    <span className="font-mono-bench text-xs font-medium text-[hsl(var(--bench-muted))]">
                      {lang === 'fr' ? 'Inspecteur de chaînes système' : 'System pipeline inspector'}
                    </span>
                    <div role="tablist" aria-label={lang === 'fr' ? 'Choisir un système' : 'Select system'} className="flex flex-wrap gap-1">
                      {caseStudies.map((c) => (
                        <button
                          key={c.slug}
                          role="tab"
                          aria-selected={benchSlug === c.slug}
                          type="button"
                          onClick={() => setBenchSlug(c.slug)}
                          className={`min-h-[36px] px-2.5 py-1 rounded font-mono-bench text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--signal))] ${
                            benchSlug === c.slug
                              ? 'bg-[hsl(var(--signal))] text-slate-950'
                              : 'bench-panel text-[hsl(var(--bench-muted))] hover:text-[hsl(var(--bench-ink))]'
                          }`}
                        >
                          {c.slug === 'noepora'
                            ? 'Noépora'
                            : c.slug === 'humuscope'
                            ? 'Humuscope'
                            : 'Vision insectes'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 sm:p-5 space-y-4">
                    <div className="grid sm:grid-cols-12 gap-4 items-center">
                      <figure className="sm:col-span-5 rounded-lg overflow-hidden border border-[hsl(var(--bench-line))]">
                        <img
                          src={benchStudy.coverImage.src}
                          width={benchStudy.coverImage.width}
                          height={benchStudy.coverImage.height}
                          alt={benchStudy.coverImage.alt[lang]}
                          className="w-full h-44 object-cover bg-black/10"
                        />
                      </figure>

                      <div className="sm:col-span-7 space-y-2.5">
                        <div className="font-mono-bench text-xs text-[hsl(var(--signal))]">
                          {benchStudy.statusLabel[lang]}
                        </div>
                        <h2 className="text-xl font-bold">{benchStudy.title[lang]}</h2>
                        <p className="text-xs sm:text-sm text-[hsl(var(--bench-muted))] leading-relaxed">
                          {benchStudy.keyFact[lang]}
                        </p>
                        <button
                          type="button"
                          onClick={() => openCase(benchStudy.slug)}
                          className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-lg bench-inset text-xs font-mono-bench font-medium hover:border-[hsl(var(--signal))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--signal))] transition-colors"
                        >
                          {t.sections.openCase}
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                      {benchStudy.pipelineSteps.map((step) => (
                        <div key={step.label.fr} className="bench-inset rounded-lg p-3 min-w-0">
                          <div className="font-mono-bench text-[11px] font-medium text-[hsl(var(--signal))] mb-1">
                            {step.label[lang]}
                          </div>
                          <p className="text-xs text-[hsl(var(--bench-muted))] leading-snug break-words">
                            {step.detail[lang]}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Case studies cards */}
            <section id="cases" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 border-b border-[hsl(var(--bench-line))]">
              <div className="max-w-2xl mb-10">
                <h2 className="text-3xl font-bold mb-2">{t.sections.casesTitle}</h2>
                <p className="text-sm sm:text-base text-[hsl(var(--bench-muted))]">
                  {t.sections.casesIntro}
                </p>
              </div>

              <div className="grid lg:grid-cols-3 gap-6">
                {caseStudies.map((study) => (
                  <article key={study.slug} className="bench-panel rounded-xl overflow-hidden flex flex-col justify-between">
                    <div>
                      <img
                        src={study.coverImage.src}
                        width={study.coverImage.width}
                        height={study.coverImage.height}
                        loading="lazy"
                        alt={study.coverImage.alt[lang]}
                        className="w-full h-48 object-cover bg-black/10 border-b border-[hsl(var(--bench-line))]"
                      />
                      <div className="p-5 space-y-3">
                        <div className="font-mono-bench text-xs text-[hsl(var(--signal))]">
                          {study.statusLabel[lang]}
                        </div>
                        <h3 className="text-xl font-bold leading-snug">{study.title[lang]}</h3>
                        <p className="text-sm text-[hsl(var(--bench-muted))] leading-relaxed">
                          {study.summary[lang]}
                        </p>
                        <div className="bench-inset rounded-lg p-3 text-xs text-[hsl(var(--bench-muted))] leading-relaxed">
                          <span className="font-mono-bench text-[hsl(var(--amber))] font-medium block mb-0.5">
                            {lang === 'fr' ? 'Limite ou constat mesuré' : 'Measured finding / limit'}
                          </span>
                          {study.keyFact[lang]}
                        </div>
                      </div>
                    </div>

                    <div className="p-5 pt-0 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => openCase(study.slug)}
                        className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-lg bg-[hsl(var(--signal))] text-slate-950 text-xs font-semibold hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--signal))] transition-opacity"
                      >
                        {t.sections.openCase}
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>

                      {study.links.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 min-h-[44px] px-3 py-2 rounded-lg bench-inset text-xs font-medium hover:border-[hsl(var(--signal))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--signal))] transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          {link.label[lang]}
                        </a>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* Secondary projects */}
            <section id="projects" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 border-b border-[hsl(var(--bench-line))]">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                <div className="max-w-2xl">
                  <h2 className="text-3xl font-bold mb-2">{t.sections.secondaryTitle}</h2>
                  <p className="text-sm sm:text-base text-[hsl(var(--bench-muted))]">
                    {t.sections.secondaryIntro}
                  </p>
                </div>

                <div role="group" aria-label={lang === 'fr' ? 'Filtrer par domaine' : 'Filter by domain'} className="flex flex-wrap gap-1.5">
                  {(
                    [
                      { id: 'all', label: t.sections.filterAll },
                      { id: 'systems', label: t.sections.filterSystems },
                      { id: 'instrumentation', label: t.sections.filterInstrumentation },
                      { id: 'pedagogy', label: t.sections.filterPedagogy },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={filter === item.id}
                      onClick={() => setFilter(item.id)}
                      className={`min-h-[44px] px-3.5 py-2 rounded-lg font-mono-bench text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--signal))] ${
                        filter === item.id
                          ? 'bg-[hsl(var(--signal))] text-slate-950'
                          : 'bench-panel text-[hsl(var(--bench-muted))] hover:text-[hsl(var(--bench-ink))]'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                {filteredSecondary.map((project) => (
                  <article key={project.id} className="bench-panel rounded-xl p-5 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-bench text-xs px-2 py-0.5 rounded bg-[hsl(var(--amber-soft))] text-[hsl(var(--amber))] font-medium">
                        {project.statusLabel[lang]}
                      </span>
                      <span className="font-mono-bench text-xs text-[hsl(var(--bench-muted))]">
                        {project.role[lang]}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold">{project.title[lang]}</h3>
                      <p className="text-xs font-mono-bench text-[hsl(var(--signal))] mt-1">
                        {project.subtitle[lang]}
                      </p>
                    </div>

                    <p className="text-sm text-[hsl(var(--bench-muted))] leading-relaxed">
                      {project.description[lang]}
                    </p>

                    <div className="grid sm:grid-cols-2 gap-3 text-xs">
                      <div className="bench-inset rounded-lg p-3">
                        <div className="font-mono-bench text-[hsl(var(--signal))] font-medium mb-1">
                          {t.sections.whatWorksLabel}
                        </div>
                        <p className="text-[hsl(var(--bench-muted))] leading-relaxed">
                          {project.whatWorks[lang]}
                        </p>
                      </div>
                      <div className="bench-inset rounded-lg p-3">
                        <div className="font-mono-bench text-[hsl(var(--amber))] font-medium mb-1">
                          {t.sections.limitsLabel}
                        </div>
                        <p className="text-[hsl(var(--bench-muted))] leading-relaxed">
                          {project.limits[lang]}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="font-mono-bench text-[11px] px-2 py-0.5 rounded bench-inset">
                          {tech}
                        </span>
                      ))}
                    </div>

                    {project.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-mono-bench text-[hsl(var(--signal))] hover:underline"
                      >
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        {link.label[lang]}
                      </a>
                    ))}
                  </article>
                ))}
              </div>
            </section>

            {/* Methods */}
            <section id="methods" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 border-b border-[hsl(var(--bench-line))]">
              <div className="max-w-2xl mb-10">
                <h2 className="text-3xl font-bold mb-2">{t.sections.methodsTitle}</h2>
                <p className="text-sm sm:text-base text-[hsl(var(--bench-muted))]">
                  {t.sections.methodsIntro}
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                {methodGroups.map((group) => (
                  <div key={group.id} className="bench-panel rounded-xl p-5 space-y-3">
                    <h3 className="text-lg font-bold">{group.title[lang]}</h3>
                    <p className="text-sm text-[hsl(var(--bench-muted))] leading-relaxed">
                      {group.summary[lang]}
                    </p>
                    <ul className="space-y-1.5 text-xs text-[hsl(var(--bench-ink))] pt-2 border-t border-[hsl(var(--bench-line))]">
                      {group.proofs.map((proof) => (
                        <li key={proof.fr} className="flex items-start gap-2">
                          <span className="font-mono-bench text-[hsl(var(--signal))]" aria-hidden="true">›</span>
                          <span>{proof[lang]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="bench-panel rounded-xl p-5 max-w-4xl">
                <div className="font-mono-bench text-xs text-[hsl(var(--signal))] mb-1">
                  {t.sections.aiNoteTitle}
                </div>
                <p className="text-sm text-[hsl(var(--bench-muted))] leading-relaxed">
                  {t.sections.aiNoteBody}
                </p>
              </div>
            </section>

            {/* Background */}
            <section id="background" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 border-b border-[hsl(var(--bench-line))]">
              <div className="max-w-2xl mb-10">
                <h2 className="text-3xl font-bold mb-2">{t.sections.backgroundTitle}</h2>
                <p className="text-sm sm:text-base text-[hsl(var(--bench-muted))]">
                  {t.sections.backgroundIntro}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {timeline.map((entry) => (
                  <div key={entry.id} className="bench-panel rounded-xl p-5 space-y-2">
                    <div className="font-mono-bench text-xs text-[hsl(var(--signal))]">
                      {entry.period[lang]}
                    </div>
                    <h3 className="text-lg font-bold">{entry.title[lang]}</h3>
                    <div className="text-xs font-mono-bench text-[hsl(var(--bench-muted))]">
                      {entry.organization[lang]}
                    </div>
                    <p className="text-sm text-[hsl(var(--bench-muted))] leading-relaxed pt-1">
                      {entry.description[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Contact */}
            <section id="contact" className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
              <div className="bench-panel rounded-xl p-6 sm:p-8 grid lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-5 space-y-2">
                  <h2 className="text-3xl font-bold">{t.sections.contactTitle}</h2>
                  <p className="text-sm text-[hsl(var(--bench-muted))]">{t.sections.contactIntro}</p>
                  <div className="inline-flex items-center gap-2 text-xs font-mono-bench text-[hsl(var(--bench-muted))] pt-1">
                    <MapPin className="w-4 h-4 text-[hsl(var(--signal))]" aria-hidden="true" />
                    {contactInfo.location[lang]}
                  </div>
                </div>

                <div className="lg:col-span-7 grid sm:grid-cols-3 gap-3">
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="bench-inset rounded-lg p-4 hover:border-[hsl(var(--signal))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--signal))] transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[hsl(var(--signal))] mb-2" aria-hidden="true" />
                    <div className="font-mono-bench text-xs text-[hsl(var(--bench-muted))]">Email</div>
                    <div className="text-xs sm:text-sm font-medium mt-1 break-all">{contactInfo.email}</div>
                  </a>

                  <a
                    href={contactInfo.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bench-inset rounded-lg p-4 hover:border-[hsl(var(--signal))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--signal))] transition-colors"
                  >
                    <Github className="w-4 h-4 text-[hsl(var(--bench-ink))] mb-2" aria-hidden="true" />
                    <div className="font-mono-bench text-xs text-[hsl(var(--bench-muted))]">GitHub</div>
                    <div className="text-xs sm:text-sm font-medium mt-1">{contactInfo.githubHandle}</div>
                  </a>

                  <a
                    href={contactInfo.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bench-inset rounded-lg p-4 hover:border-[hsl(var(--signal))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--signal))] transition-colors"
                  >
                    <Linkedin className="w-4 h-4 text-[hsl(var(--amber))] mb-2" aria-hidden="true" />
                    <div className="font-mono-bench text-xs text-[hsl(var(--bench-muted))]">LinkedIn</div>
                    <div className="text-xs sm:text-sm font-medium mt-1">Mathis Steinmann</div>
                  </a>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      <footer className="border-t border-[hsl(var(--bench-line))] py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs font-mono-bench text-[hsl(var(--bench-muted))]">
          <span>© 2026 Mathis Steinmann</span>
          <span>{t.sections.footerNote}</span>
        </div>
      </footer>
    </div>
  );
}

export default App;

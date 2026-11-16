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
  type SecondaryProject,
} from '@/data/portfolioData';
import { usePortfolioState } from '@/hooks/usePortfolioState';
import { CaseStudyPage } from '@/components/CaseStudyPage';

type DomainFilter = 'all' | SecondaryProject['domain'];

export function App() {
  const { lang, setLang, activeCase, openCase, closeCase, theme, toggleTheme } =
    usePortfolioState('light');
  const [filter, setFilter] = useState<DomainFilter>('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const t = uiCopy[lang];
  const activeStudy = activeCase ? caseStudies.find((c) => c.slug === activeCase) ?? null : null;

  const filteredSecondary =
    filter === 'all'
      ? secondaryProjects
      : secondaryProjects.filter((p) => p.domain === filter);

  const navLinks = [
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
    <div className="min-h-screen flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[hsl(var(--accent-bio))] focus:text-white focus:text-sm focus:font-medium"
      >
        {t.skipToContent}
      </a>

      {/* Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-[hsl(var(--border-col))] bg-[hsl(var(--bg))/0.92] backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              if (activeStudy) closeCase();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-baseline gap-2.5 min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--accent-bio))] rounded px-1"
          >
            <span className="font-editorial text-xl font-medium tracking-tight truncate">
              Mathis Steinmann
            </span>
            <span className="hidden sm:inline font-mono-tech text-xs text-[hsl(var(--ink-muted))]">
              L3 Bio-info
            </span>
          </a>

          <nav aria-label={lang === 'fr' ? 'Navigation principale' : 'Main navigation'} className="hidden md:flex items-center gap-1">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="px-3 py-2 text-sm text-[hsl(var(--ink-muted))] hover:text-[hsl(var(--ink))] rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--accent-bio))] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {/* Language toggle */}
            <div
              role="group"
              aria-label={lang === 'fr' ? 'Choix de la langue' : 'Language selector'}
              className="inline-flex rounded-lg paper-card p-0.5"
            >
              {(['fr', 'en'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  aria-pressed={lang === code}
                  className={`min-w-[38px] min-h-[36px] px-2 rounded-md font-mono-tech text-xs font-medium uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--accent-bio))] ${
                    lang === code
                      ? 'bg-[hsl(var(--ink))] text-[hsl(var(--bg))]'
                      : 'text-[hsl(var(--ink-muted))] hover:text-[hsl(var(--ink))]'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            {/* Theme toggle */}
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
              className="min-w-[44px] min-h-[44px] rounded-lg paper-card flex items-center justify-center text-[hsl(var(--ink-muted))] hover:text-[hsl(var(--ink))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--accent-bio))] transition-colors"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={lang === 'fr' ? 'Ouvrir le menu' : 'Toggle menu'}
              className="md:hidden min-w-[44px] min-h-[44px] rounded-lg paper-card flex items-center justify-center text-[hsl(var(--ink))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--accent-bio))]"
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
          <div className="md:hidden border-t border-[hsl(var(--border-col))] bg-[hsl(var(--surface))] px-4 py-3 space-y-1">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="block min-h-[44px] flex items-center px-3 rounded-lg text-sm font-medium text-[hsl(var(--ink))] hover:bg-[hsl(var(--surface-muted))]"
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </header>

      <main id="main-content" className="flex-1">
        {activeStudy ? (
          <CaseStudyPage
            key={activeStudy.slug}
            study={activeStudy}
            lang={lang}
            onBack={closeCase}
            onSelectCase={openCase}
          />
        ) : (
          <>
            {/* Hero */}
            <section id="top" className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-16 border-b border-[hsl(var(--border-col))]">
              <div className="grid lg:grid-cols-12 gap-10 items-start">
                <div className="lg:col-span-7 space-y-6">
                  <div className="space-y-2">
                    <p className="font-mono-tech text-xs sm:text-sm text-[hsl(var(--accent-bio))] font-medium">
                      {t.hero.eyebrow}
                    </p>
                    <p className="text-sm text-[hsl(var(--ink-muted))]">
                      {t.hero.roleNote}
                    </p>
                  </div>

                  <h1 className="text-4xl sm:text-6xl font-medium tracking-tight leading-[1.08]">
                    {t.hero.headline}
                  </h1>

                  <p className="text-base sm:text-lg text-[hsl(var(--ink-muted))] leading-relaxed max-w-[62ch]">
                    {t.hero.lead}
                  </p>

                  <div className="flex flex-wrap gap-3 pt-1">
                    <a
                      href="#cases"
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick('#cases');
                      }}
                      className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[hsl(var(--accent-bio))] text-white text-sm font-medium hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[hsl(var(--accent-bio))] transition-opacity"
                    >
                      {t.hero.primaryCta}
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>

                    <a
                      href={contactInfo.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg paper-card text-sm font-medium hover:border-[hsl(var(--accent-bio))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--accent-bio))] transition-colors"
                    >
                      <Github className="w-4 h-4" aria-hidden="true" />
                      {t.hero.secondaryCta}
                    </a>

                    <a
                      href={contactInfo.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg paper-card text-sm font-medium hover:border-[hsl(var(--accent-bio))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--accent-bio))] transition-colors"
                    >
                      <Linkedin className="w-4 h-4" aria-hidden="true" />
                      {t.hero.tertiaryCta}
                    </a>
                  </div>
                </div>

                {/* Real Evidence Diptych */}
                <div className="lg:col-span-5 space-y-3">
                  <div className="font-mono-tech text-xs text-[hsl(var(--ink-muted))]">
                    {t.hero.diptychTitle}
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <figure className="paper-card rounded-xl overflow-hidden">
                      <img
                        src={caseStudies[1].coverImage.src}
                        width={caseStudies[1].coverImage.width}
                        height={caseStudies[1].coverImage.height}
                        alt={caseStudies[1].coverImage.alt[lang]}
                        className="w-full h-44 sm:h-52 object-cover"
                      />
                      <figcaption className="p-2.5 text-xs border-t border-[hsl(var(--border-col))]">
                        <span className="font-medium block">Humuscope</span>
                        <span className="text-[hsl(var(--ink-muted))]">
                          {lang === 'fr' ? 'Boîtier ESP32 / LoRaWAN' : 'ESP32 / LoRaWAN node'}
                        </span>
                      </figcaption>
                    </figure>

                    <figure className="paper-card rounded-xl overflow-hidden">
                      <img
                        src={caseStudies[0].coverImage.src}
                        width={caseStudies[0].coverImage.width}
                        height={caseStudies[0].coverImage.height}
                        alt={caseStudies[0].coverImage.alt[lang]}
                        className="w-full h-44 sm:h-52 object-cover"
                      />
                      <figcaption className="p-2.5 text-xs border-t border-[hsl(var(--border-col))]">
                        <span className="font-medium block">Noépora Learn</span>
                        <span className="text-[hsl(var(--ink-muted))]">
                          {lang === 'fr' ? 'Fiches et carte des notions' : 'Sheets & concept map'}
                        </span>
                      </figcaption>
                    </figure>
                  </div>
                </div>
              </div>
            </section>

            {/* Case Studies */}
            <section id="cases" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 border-b border-[hsl(var(--border-col))]">
              <div className="max-w-2xl mb-10">
                <h2 className="text-3xl sm:text-4xl font-medium mb-3">{t.sections.casesTitle}</h2>
                <p className="text-[hsl(var(--ink-muted))]">{t.sections.casesIntro}</p>
              </div>

              <div className="space-y-8">
                {caseStudies.map((study, idx) => (
                  <article
                    key={study.slug}
                    className="paper-card rounded-2xl overflow-hidden grid lg:grid-cols-12"
                  >
                    <div className={`lg:col-span-5 bg-black/5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                      <img
                        src={study.coverImage.src}
                        width={study.coverImage.width}
                        height={study.coverImage.height}
                        loading={idx === 0 ? 'eager' : 'lazy'}
                        alt={study.coverImage.alt[lang]}
                        className="w-full h-64 lg:h-full max-h-[380px] object-cover"
                      />
                    </div>

                    <div className={`lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono-tech text-xs px-2.5 py-1 rounded bg-[hsl(var(--accent-bio-soft))] text-[hsl(var(--accent-bio))] font-medium">
                            {study.statusLabel[lang]}
                          </span>
                          <span className="font-mono-tech text-xs text-[hsl(var(--ink-muted))]">
                            {study.contextTag[lang]}
                          </span>
                        </div>

                        <div>
                          <h3 className="text-2xl sm:text-3xl font-medium mb-1.5">
                            {study.title[lang]}
                          </h3>
                          <p className="text-sm font-medium text-[hsl(var(--accent-inst))]">
                            {study.subtitle[lang]}
                          </p>
                        </div>

                        <p className="text-sm sm:text-[15px] text-[hsl(var(--ink-muted))] leading-relaxed max-w-[65ch]">
                          {study.summary[lang]}
                        </p>

                        <div className="paper-muted rounded-lg p-3.5 text-xs sm:text-sm text-[hsl(var(--ink))] leading-relaxed">
                          <span className="font-mono-tech text-xs text-[hsl(var(--accent-warn))] font-medium mr-2">
                            {lang === 'fr' ? 'Constat clé :' : 'Key finding:'}
                          </span>
                          {study.keyFact[lang]}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 pt-2">
                        <button
                          type="button"
                          onClick={() => openCase(study.slug)}
                          className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg bg-[hsl(var(--ink))] text-[hsl(var(--bg))] text-sm font-medium hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[hsl(var(--accent-bio))] transition-opacity"
                        >
                          {t.sections.openCase}
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>

                        {study.links.map((link) => (
                          <a
                            key={link.url}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg paper-card text-sm font-medium hover:border-[hsl(var(--accent-bio))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--accent-bio))] transition-colors"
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
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* Secondary Projects */}
            <section id="projects" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 border-b border-[hsl(var(--border-col))]">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                <div className="max-w-2xl">
                  <h2 className="text-3xl sm:text-4xl font-medium mb-3">
                    {t.sections.secondaryTitle}
                  </h2>
                  <p className="text-[hsl(var(--ink-muted))]">{t.sections.secondaryIntro}</p>
                </div>

                <div role="group" aria-label={lang === 'fr' ? 'Filtrer par domaine' : 'Filter by domain'} className="flex flex-wrap gap-2">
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
                      className={`min-h-[44px] px-3.5 py-2 rounded-lg text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--accent-bio))] ${
                        filter === item.id
                          ? 'bg-[hsl(var(--ink))] text-[hsl(var(--bg))]'
                          : 'paper-card text-[hsl(var(--ink-muted))] hover:text-[hsl(var(--ink))]'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {filteredSecondary.map((project) => (
                  <article key={project.id} className="paper-card rounded-xl p-6 flex flex-col justify-between gap-5">
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono-tech text-xs px-2.5 py-1 rounded paper-muted text-[hsl(var(--accent-warn))] font-medium">
                          {project.statusLabel[lang]}
                        </span>
                        <span className="font-mono-tech text-xs text-[hsl(var(--ink-muted))]">
                          {project.role[lang]}
                        </span>
                      </div>

                      <div>
                        <h3 className="text-2xl font-medium mb-1">{project.title[lang]}</h3>
                        <p className="text-sm text-[hsl(var(--accent-inst))] font-medium">
                          {project.subtitle[lang]}
                        </p>
                      </div>

                      <p className="text-sm text-[hsl(var(--ink-muted))] leading-relaxed">
                        {project.description[lang]}
                      </p>

                      {project.image && (
                        <figure className="rounded-lg overflow-hidden border border-[hsl(var(--border-col))]">
                          <img
                            src={project.image.src}
                            width={project.image.width}
                            height={project.image.height}
                            loading="lazy"
                            alt={project.image.alt[lang]}
                            className="w-full h-44 object-cover"
                          />
                          <figcaption className="px-3 py-2 text-xs text-[hsl(var(--ink-muted))] bg-[hsl(var(--surface-muted))]">
                            {project.image.caption[lang]}
                          </figcaption>
                        </figure>
                      )}

                      <dl className="space-y-2 text-sm pt-1">
                        <div>
                          <dt className="font-semibold text-xs uppercase tracking-wide text-[hsl(var(--accent-bio))]">
                            {t.sections.whatWorksLabel}
                          </dt>
                          <dd className="text-[hsl(var(--ink-muted))] mt-0.5">{project.whatWorks[lang]}</dd>
                        </div>
                        <div>
                          <dt className="font-semibold text-xs uppercase tracking-wide text-[hsl(var(--accent-warn))]">
                            {t.sections.limitsLabel}
                          </dt>
                          <dd className="text-[hsl(var(--ink-muted))] mt-0.5">{project.limits[lang]}</dd>
                        </div>
                      </dl>
                    </div>

                    <div className="space-y-3 pt-2 border-t border-[hsl(var(--border-col))]">
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span key={tech} className="font-mono-tech text-xs px-2 py-0.5 rounded paper-muted">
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
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-[hsl(var(--accent-inst))] hover:underline"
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

            {/* Methods */}
            <section id="methods" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 border-b border-[hsl(var(--border-col))]">
              <div className="max-w-2xl mb-10">
                <h2 className="text-3xl sm:text-4xl font-medium mb-3">{t.sections.methodsTitle}</h2>
                <p className="text-[hsl(var(--ink-muted))]">{t.sections.methodsIntro}</p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
                {methodGroups.map((group) => (
                  <div key={group.id} className="paper-card rounded-xl p-5 flex flex-col gap-3">
                    <h3 className="text-xl font-medium">{group.title[lang]}</h3>
                    <p className="text-sm text-[hsl(var(--ink-muted))] leading-relaxed">
                      {group.summary[lang]}
                    </p>
                    <ul className="space-y-1.5 text-xs text-[hsl(var(--ink))] pt-2 border-t border-[hsl(var(--border-col))]">
                      {group.proofs.map((proof) => (
                        <li key={proof.fr} className="flex items-start gap-2">
                          <span className="text-[hsl(var(--accent-bio))] mt-0.5" aria-hidden="true">•</span>
                          <span>{proof[lang]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="paper-muted rounded-xl p-5 sm:p-6 max-w-4xl">
                <h3 className="text-lg font-medium mb-1.5">{t.sections.aiNoteTitle}</h3>
                <p className="text-sm text-[hsl(var(--ink-muted))] leading-relaxed">
                  {t.sections.aiNoteBody}
                </p>
              </div>
            </section>

            {/* Background / Parcours */}
            <section id="background" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 border-b border-[hsl(var(--border-col))]">
              <div className="max-w-2xl mb-10">
                <h2 className="text-3xl sm:text-4xl font-medium mb-3">{t.sections.backgroundTitle}</h2>
                <p className="text-[hsl(var(--ink-muted))]">{t.sections.backgroundIntro}</p>
              </div>

              <div className="space-y-4">
                {timeline.map((entry) => (
                  <div
                    key={entry.id}
                    className="paper-card rounded-xl p-5 sm:p-6 grid md:grid-cols-12 gap-4 items-start"
                  >
                    <div className="md:col-span-4">
                      <div className="font-mono-tech text-xs text-[hsl(var(--accent-bio))] font-medium">
                        {entry.period[lang]}
                      </div>
                      <div className="text-sm text-[hsl(var(--ink-muted))] mt-1">
                        {entry.organization[lang]}
                      </div>
                    </div>
                    <div className="md:col-span-8">
                      <h3 className="text-xl font-medium mb-1.5">{entry.title[lang]}</h3>
                      <p className="text-sm text-[hsl(var(--ink-muted))] leading-relaxed max-w-[68ch]">
                        {entry.description[lang]}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Contact */}
            <section id="contact" className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
              <div className="grid lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5">
                  <h2 className="text-3xl sm:text-4xl font-medium mb-3">{t.sections.contactTitle}</h2>
                  <p className="text-[hsl(var(--ink-muted))] mb-4">{t.sections.contactIntro}</p>
                  <div className="inline-flex items-center gap-2 text-sm text-[hsl(var(--ink-muted))]">
                    <MapPin className="w-4 h-4 text-[hsl(var(--accent-bio))]" aria-hidden="true" />
                    {contactInfo.location[lang]}
                  </div>
                </div>

                <div className="lg:col-span-7 grid sm:grid-cols-3 gap-4">
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="paper-card rounded-xl p-4 hover:border-[hsl(var(--accent-bio))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--accent-bio))] transition-colors"
                  >
                    <Mail className="w-5 h-5 text-[hsl(var(--accent-bio))] mb-3" aria-hidden="true" />
                    <div className="text-xs font-mono-tech text-[hsl(var(--ink-muted))]">Email</div>
                    <div className="text-sm font-medium mt-1 break-all">{contactInfo.email}</div>
                  </a>

                  <a
                    href={contactInfo.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="paper-card rounded-xl p-4 hover:border-[hsl(var(--accent-bio))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--accent-bio))] transition-colors"
                  >
                    <Github className="w-5 h-5 text-[hsl(var(--ink))] mb-3" aria-hidden="true" />
                    <div className="text-xs font-mono-tech text-[hsl(var(--ink-muted))]">GitHub</div>
                    <div className="text-sm font-medium mt-1">{contactInfo.githubHandle}</div>
                  </a>

                  <a
                    href={contactInfo.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="paper-card rounded-xl p-4 hover:border-[hsl(var(--accent-bio))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--accent-bio))] transition-colors"
                  >
                    <Linkedin className="w-5 h-5 text-[hsl(var(--accent-inst))] mb-3" aria-hidden="true" />
                    <div className="text-xs font-mono-tech text-[hsl(var(--ink-muted))]">LinkedIn</div>
                    <div className="text-sm font-medium mt-1">Mathis Steinmann</div>
                  </a>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      <footer className="border-t border-[hsl(var(--border-col))] py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[hsl(var(--ink-muted))]">
          <span>© 2026 Mathis Steinmann</span>
          <span>{t.sections.footerNote}</span>
        </div>
      </footer>
    </div>
  );
}

export default App;

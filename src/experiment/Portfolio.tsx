import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, PointerEvent } from "react";
import { flushSync } from "react-dom";
import {
  motion,
  MotionConfig,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Pause,
  Play,
  Plus,
  Minus,
} from "lucide-react";
import {
  caseStudies,
  secondaryProjects,
  contactInfo,
} from "../portfolioContent";
import type { CaseStudy } from "../portfolioContent";
import LivingMatter from "./LivingMatter";
import { useDiagnostics } from "./useDiagnostics";
import "./portfolio.css";

const titles = ["Noépora Learn", "Humuscope", "Vision sur les insectes"];
const words = [
  "Relier les savoirs.",
  "Écouter la terre.",
  "Observer l’invisible.",
];
const domains = [
  "APPRENTISSAGE & IA",
  "VIVANT & INSTRUMENTATION",
  "VISION & RECHERCHE",
];
const colors = ["#bdd4a4", "#d8ab70", "#a8caca"];
const image = (file: string) => `${import.meta.env.BASE_URL}images/${file}`;
const getCase = () =>
  caseStudies.find((p) => `#projet/${p.slug}` === location.hash) ?? null;
type ViewDocument = Document & {
  startViewTransition?: (update: () => void) => {
    finished: Promise<void>;
    ready: Promise<void>;
    updateCallbackDone: Promise<void>;
  };
};

function SpecimenMark() {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path d="M20 3C8 10 8 30 20 37C32 30 32 10 20 3Z" stroke="currentColor" />
      <path d="M3 20C10 8 30 8 37 20C30 32 10 32 3 20Z" stroke="currentColor" />
      <circle cx="20" cy="20" r="4" fill="currentColor" />
    </svg>
  );
}

function Passage({ reduced }: { reduced: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const rotate = useTransform(scrollYProgress, [0, 1], [-32, 32]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.5, 1, 1.5]);
  const y = useTransform(scrollYProgress, [0, 1], [200, -220]);
  const secondaryY = useTransform(scrollYProgress, [0, 1], [-100, 180]);
  const letterSpace = useTransform(
    scrollYProgress,
    [0.1, 0.7],
    [".1em", "-.06em"],
  );
  return (
    <section className="passage" ref={ref} aria-label="Du vivant aux idées">
      <div className="passage-sticky">
        <span className="eyebrow passage-label">
          DES TERRAINS QUI SE RENCONTRENT
        </span>
        <motion.div
          className="orbital-diagram"
          style={reduced ? undefined : { rotate, scale }}
          aria-hidden="true"
        >
          <i />
          <i />
          <i />
          <i />
          <span>bio</span>
          <span>code</span>
          <span>matière</span>
        </motion.div>
        <motion.div
          className="passage-image passage-image-one"
          style={reduced ? undefined : { y }}
        >
          <img
            src={image("humuscope-electronique.webp")}
            alt=""
            loading="lazy"
          />
        </motion.div>
        <motion.div
          className="passage-image passage-image-two"
          style={reduced ? undefined : { y: secondaryY }}
        >
          <img src={image("noepora-carte.jpg")} alt="" loading="lazy" />
        </motion.div>
        <motion.h2 style={reduced ? undefined : { letterSpacing: letterSpace }}>
          Tout est <em>lié.</em>
        </motion.h2>
        <p className="passage-caption">
          Un cours devient une carte.
          <br />
          Un signal devient une observation.
          <br />
          Une idée prend forme.
        </p>
        <span className="passage-bottom eyebrow">
          EXPLORER LES CONNEXIONS <ArrowDown size={14} />
        </span>
      </div>
    </section>
  );
}

function ProjectScene({
  project,
  index,
  open,
  reduced,
  selected,
}: {
  project: CaseStudy;
  index: number;
  open: (p: CaseStudy) => void;
  reduced: boolean;
  selected: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const [inspect, setInspect] = useState(false);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [110, -110]);
  const rotate = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [index % 2 ? -6 : 6, 0, index % 2 ? 4 : -4],
  );
  const imgY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);
  const observe = (e: PointerEvent<HTMLAnchorElement>) => {
    if (reduced || e.pointerType !== "mouse") return;
    const target = e.currentTarget,
      bounds = target.getBoundingClientRect();
    const x = (e.clientX - bounds.left) / bounds.width,
      y = (e.clientY - bounds.top) / bounds.height;
    target.style.setProperty("--px", `${x * 100}%`);
    target.style.setProperty("--py", `${y * 100}%`);
    target.style.setProperty("--tilt-x", `${(y - 0.5) * -5}deg`);
    target.style.setProperty("--tilt-y", `${(x - 0.5) * 5}deg`);
    target.dataset.inspect = "true";
    setInspect(true);
  };
  return (
    <section
      className={`project-scene scene-${index}`}
      ref={ref}
      style={{ "--project-color": colors[index] } as CSSProperties}
      aria-labelledby={`title-${project.slug}`}
    >
      <div className="project-topline">
        <span className="eyebrow">
          0{index + 1} / {domains[index]}
        </span>
        <span className="eyebrow">{project.statusLabel.fr}</span>
      </div>
      <div className="scene-composition">
        <span className="scene-index" aria-hidden="true">
          0{index + 1}
        </span>
        <div className="scene-copy">
          <h3
            id={`title-${project.slug}`}
            style={{
              viewTransitionName: selected ? "project-title" : undefined,
            }}
          >
            {titles[index]}
          </h3>
          <p>{words[index]}</p>
          <a
            className="text-link"
            href={`#projet/${project.slug}`}
            onClick={(e) => {
              e.preventDefault();
              open(project);
            }}
          >
            Explorer le projet <ArrowUpRight size={18} />
          </a>
        </div>
        <motion.div
          className="scene-visual"
          style={reduced ? undefined : { y, rotate }}
        >
          <a
            href={`#projet/${project.slug}`}
            className="project-image-link"
            aria-label={`Ouvrir l’étude de cas ${titles[index]}`}
            onPointerMove={observe}
            onPointerLeave={(e) => {
              e.currentTarget.dataset.inspect = "false";
              e.currentTarget.style.setProperty("--tilt-x", "0deg");
              e.currentTarget.style.setProperty("--tilt-y", "0deg");
            }}
            onClick={(e) => {
              e.preventDefault();
              open(project);
            }}
          >
            <div
              className={`project-image-wrap image-${project.slug}`}
              style={{
                viewTransitionName: selected ? "project-image" : undefined,
              }}
            >
              <motion.img
                src={project.coverImage.src}
                width={project.coverImage.width}
                height={project.coverImage.height}
                alt={project.coverImage.alt.fr}
                loading="lazy"
                style={reduced ? undefined : { y: imgY }}
              />
              {inspect && (
                <div className="alternate-plate" aria-hidden="true">
                  <img src={project.gallery[index === 0 ? 1 : 0].src} alt="" />
                  <span>
                    {index === 0
                      ? "LA CARTE DES NOTIONS"
                      : index === 1
                        ? "SOUS LE BOÎTIER"
                        : "INTERFACE SMARTHIVE"}
                  </span>
                </div>
              )}
            </div>
            <span className="open-disc">
              <ArrowUpRight />
            </span>
            <span className="image-edge eyebrow">
              {index === 0
                ? "CAPTURE DE L’APPLICATION"
                : index === 1
                  ? "PROTOTYPE MATÉRIEL"
                  : "PROTOTYPE SMARTHIVE · FABLAB"}
            </span>
          </a>
          <div className="scene-annotation">
            <span>FIG. 0{index + 1}</span>
            <span>
              {index === 0
                ? "Des notions qui se répondent."
                : index === 1
                  ? "Du sol à la donnée."
                  : "Du terrain à la vision."}
            </span>
          </div>
        </motion.div>
        <div className="scene-orbit" aria-hidden="true" />
      </div>
    </section>
  );
}

function Study({
  project,
  close,
  next,
}: {
  project: CaseStudy;
  close: () => void;
  next: (p: CaseStudy) => void;
}) {
  const ref = useRef<HTMLElement>(null);
  const index = caseStudies.indexOf(project);
  useEffect(() => {
    ref.current?.scrollTo(0, 0);
    ref.current
      ?.querySelector<HTMLButtonElement>(".study-back")
      ?.focus({ preventScroll: true });
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab") {
        const items = [
          ...ref.current!.querySelectorAll<HTMLElement>(
            'a[href],button,summary,[tabindex="0"]',
          ),
        ].filter((el) => el.getClientRects().length);
        const first = items[0],
          last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
        if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [project, close]);
  return (
    <article
      ref={ref}
      className={`study study-${project.slug}`}
      aria-labelledby="study-title"
      style={{ "--project-color": colors[index] } as CSSProperties}
    >
      <header className="study-nav">
        <button className="study-back" onClick={close}>
          <ArrowLeft size={18} /> Retour aux projets
        </button>
        <span className="eyebrow">ÉTUDE 0{index + 1} / 03</span>
        <span className="escape-hint">ÉCHAP POUR REVENIR</span>
      </header>
      <div className="study-hero">
        <div className="eyebrow">
          {domains[index]} / {project.statusLabel.fr}
        </div>
        <h1 id="study-title" style={{ viewTransitionName: "project-title" }}>
          {titles[index]}
        </h1>
        <p>{words[index]}</p>
        <figure>
          <div
            className={`study-cover image-${project.slug}`}
            style={{ viewTransitionName: "project-image" }}
          >
            <img
              src={project.coverImage.src}
              width={project.coverImage.width}
              height={project.coverImage.height}
              alt={project.coverImage.alt.fr}
            />
          </div>
          <figcaption>{project.coverImage.caption.fr}</figcaption>
        </figure>
      </div>
      <div className="study-body">
        <div className="study-intro">
          <span className="eyebrow">L’IDÉE</span>
          <h2>{project.subtitle.fr}</h2>
          <p>{project.summary.fr}</p>
          <div className="study-links">
            {project.links.map((link) => (
              <a
                className="text-link"
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noreferrer"
              >
                {link.label.fr}
                <ArrowUpRight size={18} />
              </a>
            ))}
          </div>
        </div>
        <div className="study-facts">
          <div>
            <span className="eyebrow">CONTEXTE</span>
            <p>{project.questions.context.fr}</p>
          </div>
          <div>
            <span className="eyebrow">MON RÔLE</span>
            <p>{project.questions.role.fr}</p>
          </div>
        </div>
        <div className="study-gallery">
          {project.gallery.map((img) => (
            <figure key={img.src}>
              <img
                src={img.src}
                width={img.width}
                height={img.height}
                alt={img.alt.fr}
                loading="lazy"
              />
              <figcaption>{img.caption.fr}</figcaption>
            </figure>
          ))}
        </div>
        <details className="technical-details">
          <summary>
            Dans l’atelier <Plus size={20} />
          </summary>
          <div className="detail-inner">
            <h3>Architecture</h3>
            <ol>
              {project.pipelineSteps.map((s) => (
                <li key={s.label.fr}>
                  <h4>{s.label.fr}</h4>
                  <p>{s.detail.fr}</p>
                </li>
              ))}
            </ol>
            <h3>Choix et essais</h3>
            <p>{project.questions.decisions.fr}</p>
            <p>{project.questions.tested.fr}</p>
            <h3>Difficultés et limites</h3>
            <p>{project.questions.difficulties.fr}</p>
            <p>{project.questions.limits.fr}</p>
            <div className="stack-list">
              {project.stack.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>
        </details>
        <button
          className="next-project"
          onClick={() => next(caseStudies[(index + 1) % caseStudies.length])}
        >
          <span className="eyebrow">EXPLORER UNE AUTRE CONNEXION</span>
          <span>
            {titles[(index + 1) % titles.length]}
            <ArrowRight />
          </span>
        </button>
      </div>
    </article>
  );
}

export default function Portfolio() {
  useDiagnostics();
  const systemReduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const reduced =
    !!systemReduced ||
    paused ||
    new URLSearchParams(location.search).has("reduced-motion");
  const [active, setActive] = useState<CaseStudy | null>(getCase);
  const [transitionSlug, setTransitionSlug] = useState<string | null>(null);
  const [transitionSource, setTransitionSource] = useState<"hero" | "gallery">(
    "gallery",
  );
  const [expanded, setExpanded] = useState<string | null>(null);
  const pageRef = useRef<HTMLDivElement>(null),
    focusRef = useRef<HTMLElement | null>(null),
    activeRef = useRef(active);
  const transitionRef = useRef<ReturnType<
    NonNullable<ViewDocument["startViewTransition"]>
  > | null>(null);
  const revisionRef = useRef(0);
  const returnScrollRef = useRef(scrollY);
  const restorationRef = useRef(history.scrollRestoration);
  useEffect(() => {
    const initialRestoration = restorationRef.current;
    if (activeRef.current) history.scrollRestoration = "manual";
    return () => { history.scrollRestoration = initialRestoration; };
  }, []);
  const change = useCallback(
    (project: CaseStudy | null) => {
      const old = activeRef.current;
      if (old === project) return;
      if (project) history.scrollRestoration = "manual";
      const revision = ++revisionRef.current;
      activeRef.current = project;
      flushSync(() => setTransitionSlug((project ?? old)?.slug ?? null));
      const update = () => {
        if (revision === revisionRef.current)
          flushSync(() => setActive(project));
      };
      const restore = () => {
        if (project || revision !== revisionRef.current) return;
        if (focusRef.current?.isConnected) {
          window.scrollTo({ top: returnScrollRef.current, behavior: "instant" });
          focusRef.current.focus({ preventScroll: true });
        } else if (old) {
          const scene = document.getElementById(`title-${old.slug}`)?.closest('section');
          scene?.scrollIntoView({ block: "center", behavior: "instant" });
          scene?.querySelector<HTMLElement>('a')?.focus({ preventScroll: true });
        }
        history.scrollRestoration = restorationRef.current;
      };
      const doc = document as ViewDocument;
      if (doc.startViewTransition && !reduced && !transitionRef.current) {
        const transition = doc.startViewTransition(update);
        transitionRef.current = transition;
        void transition.ready.catch(() => {});
        void transition.updateCallbackDone.catch(() => {});
        void transition.finished
          .catch(() => {})
          .finally(() => {
            transitionRef.current = null;
            setTransitionSlug(null);
            restore();
          });
      } else {
        update();
        setTransitionSlug(null);
        if (!project) requestAnimationFrame(restore);
      }
    },
    [reduced],
  );
  const open = useCallback(
    (p: CaseStudy) => {
      if (!activeRef.current) {
        focusRef.current = document.activeElement as HTMLElement;
        returnScrollRef.current = scrollY;
        history.scrollRestoration = "manual";
        flushSync(() =>
          setTransitionSource(
            focusRef.current?.closest(".hero-fragment") ? "hero" : "gallery",
          ),
        );
      }
      history.pushState({ portfolioStudy: true }, "", `#projet/${p.slug}`);
      change(p);
    },
    [change],
  );
  const close = useCallback(() => {
    if (history.state?.portfolioStudy) history.back();
    else {
      history.replaceState(
        null,
        "",
        location.pathname + location.search + "#projects",
      );
      change(null);
    }
  }, [change]);
  useEffect(() => {
    const navigate = () => change(getCase());
    window.addEventListener("popstate", navigate);
    window.addEventListener("hashchange", navigate);
    return () => {
      window.removeEventListener("popstate", navigate);
      window.removeEventListener("hashchange", navigate);
    };
  }, [change]);
  useEffect(() => {
    document.body.style.overflow = active ? "hidden" : "";
    if (pageRef.current) pageRef.current.inert = !!active;
    document.title = active
      ? `${titles[caseStudies.indexOf(active)]} — Mathis Steinmann`
      : "Mathis Steinmann — Entre le vivant et le numérique";
    return () => {
      document.body.style.overflow = "";
    };
  }, [active]);
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 230]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  return (
    <MotionConfig reducedMotion={reduced ? "always" : "user"}>
      <div className={reduced ? "portfolio motion-paused" : "portfolio"}>
        <div ref={pageRef}>
          <a className="skip-link" href="#projects">
            Aller aux projets
          </a>
          <header className="site-header">
            <a
              className="wordmark"
              href="#home"
              aria-label="Mathis Steinmann, accueil"
            >
              <SpecimenMark />
              <span>
                Mathis
                <br />
                <b>Steinmann</b>
              </span>
            </a>
            <span className="header-meta eyebrow">
              BIO-INFORMATIQUE
              <br />
              NICE, FRANCE
            </span>
            <a className="header-contact" href={`mailto:${contactInfo.email}`}>
              Entrons en contact <ArrowUpRight size={16} />
            </a>
          </header>
          <nav className="floating-nav" aria-label="Navigation principale">
            <a href="#home" aria-label="Accueil">
              <SpecimenMark />
            </a>
            <a href="#projects">
              Projets <span>03</span>
            </a>
            <a href="#about">À propos</a>
            <a href="#contact" className="nav-contact">
              Contact
              <ArrowUpRight size={14} />
            </a>
          </nav>
          <main>
            <section className="hero" id="home" ref={heroRef}>
              <div className="hero-coordinate eyebrow">
                PORTFOLIO / EXPLORATIONS CHOISIES
              </div>
              <LivingMatter paused={!!active} reduced={reduced} />
              <a
                className="hero-fragment fragment-learn"
                href="#projet/noepora"
                onClick={(e) => {
                  e.preventDefault();
                  open(caseStudies[0]);
                }}
                aria-label="Découvrir Noépora Learn"
              >
                <img
                  src={caseStudies[0].coverImage.src}
                  width="1280"
                  height="1000"
                  alt=""
                  style={{
                    viewTransitionName:
                      !active &&
                      transitionSource === "hero" &&
                      transitionSlug === "noepora"
                        ? "project-image"
                        : undefined,
                  }}
                />
                <span>
                  01 / NOÉPORA LEARN <ArrowUpRight size={10} />
                </span>
              </a>
              <a
                className="hero-fragment fragment-soil"
                href="#projet/humuscope"
                onClick={(e) => {
                  e.preventDefault();
                  open(caseStudies[1]);
                }}
                aria-label="Découvrir Humuscope"
              >
                <img
                  src={caseStudies[1].coverImage.src}
                  width="1200"
                  height="800"
                  alt=""
                  style={{
                    viewTransitionName:
                      !active &&
                      transitionSource === "hero" &&
                      transitionSlug === "humuscope"
                        ? "project-image"
                        : undefined,
                  }}
                />
                <span>
                  02 / HUMUSCOPE <ArrowUpRight size={10} />
                </span>
              </a>
              <div className="specimen-axis" aria-hidden="true">
                <span>FIG. 00 — SYSTÈME VIVANT</span>
                <i />
                <span>MATIÈRE EN MOUVEMENT</span>
              </div>
              <motion.div
                className="hero-copy"
                style={reduced ? undefined : { y: heroY, opacity: heroOpacity }}
              >
                <div className="hero-kicker">
                  <span className="live-dot" />
                  <span className="eyebrow">BIOLOGIE · CODE · MATIÈRE</span>
                </div>
                <h1>
                  <span className="reveal-line">
                    <span>Entre le</span>
                  </span>
                  <span className="reveal-line">
                    <em>vivant</em>
                    <span className="hero-amp">&</span>
                  </span>
                  <span className="reveal-line">
                    <span>le numérique.</span>
                  </span>
                </h1>
                <p>
                  J’explore ce qui relie les systèmes vivants,
                  <br className="desktop-break" /> les idées et les machines.
                </p>
                <a className="hero-cta" href="#projects">
                  <span>Explorer les projets</span>
                  <span className="circle-arrow">
                    <ArrowDown size={18} />
                  </span>
                </a>
              </motion.div>
              <div className="specimen-label">
                <span className="eyebrow">01 / CONNEXIONS</span>
                <p>
                  La curiosité comme
                  <br />
                  point de départ.
                </p>
                <svg viewBox="0 0 160 40" aria-hidden="true">
                  <path
                    d="M0 35H65L100 5H160"
                    fill="none"
                    stroke="currentColor"
                  />
                  <circle cx="158" cy="5" r="2" fill="currentColor" />
                </svg>
              </div>
              <div className="hero-footer">
                <span>
                  L3 Bio-informatique
                  <br />
                  <b>Université Côte d’Azur</b>
                </span>
                <span className="hero-scroll eyebrow">
                  DÉFILER POUR EXPLORER <span>↓</span>
                </span>
                <button
                  className="motion-toggle"
                  onClick={() => setPaused((v) => !v)}
                  aria-pressed={paused}
                  aria-label={
                    paused
                      ? "Activer les animations"
                      : "Mettre les animations en pause"
                  }
                >
                  {paused ? <Play size={14} /> : <Pause size={14} />}
                  <span>
                    {paused ? "Mouvement en pause" : "Matière vivante"}
                  </span>
                </button>
              </div>
            </section>
            <Passage reduced={reduced} />
            <section id="projects" className="projects-section">
              <div className="section-heading">
                <span className="eyebrow">01 — PROJETS CHOISIS</span>
                <h2>
                  Trois terrains.
                  <br />
                  <em>Une même curiosité.</em>
                </h2>
                <span className="project-count">(03)</span>
              </div>
              {caseStudies.map((p, i) => (
                <ProjectScene
                  key={p.slug}
                  project={p}
                  index={i}
                  open={open}
                  reduced={reduced}
                  selected={
                    !active &&
                    transitionSource === "gallery" &&
                    transitionSlug === p.slug
                  }
                />
              ))}
            </section>
            <section className="workshop" id="workshop">
              <div className="workshop-heading">
                <span className="eyebrow">02 — CARNET D’ATELIER</span>
                <h2>
                  D’autres pistes,
                  <br />
                  <em>toujours en mouvement.</em>
                </h2>
              </div>
              <div className="workshop-list">
                {secondaryProjects.map((p, i) => (
                  <div
                    className={`workshop-item ${expanded === p.id ? "expanded" : ""}`}
                    key={p.id}
                  >
                    <button
                      aria-expanded={expanded === p.id}
                      aria-controls={`secondary-${p.id}`}
                      onClick={() =>
                        setExpanded(expanded === p.id ? null : p.id)
                      }
                    >
                      <span className="eyebrow">0{i + 4}</span>
                      <span className="secondary-title">
                        {
                          [
                            "Pythia / Héphaïstos",
                            "MIDAS",
                            "Sismographe",
                            "Neurone / NeuroLab",
                          ][i]
                        }
                        <small>
                          {
                            [
                              "Une voix, des agents, du matériel.",
                              "La donnée, au juste compte.",
                              "Rendre un instrument à nouveau audible.",
                              "Manipuler la neurophysiologie.",
                            ][i]
                          }
                        </small>
                      </span>
                      <span className="secondary-status">
                        {p.statusLabel.fr}
                      </span>
                      {expanded === p.id ? <Minus /> : <Plus />}
                    </button>
                    <div
                      className="secondary-detail"
                      id={`secondary-${p.id}`}
                      hidden={expanded !== p.id}
                    >
                      {p.id === "pythia" && (
                        <div
                          className="pythia-schematic"
                          aria-label="Schéma illustratif : Hub, voix, satellite"
                        >
                          <span>HUB</span>
                          <i />
                          <span>VOIX</span>
                          <i />
                          <span>SATELLITE</span>
                          <small>Schéma de principe · matériel en cours</small>
                        </div>
                      )}
                      {p.image && (
                        <img
                          src={p.image.src}
                          width={p.image.width}
                          height={p.image.height}
                          alt={p.image.alt.fr}
                          loading="lazy"
                        />
                      )}
                      <p>{p.description.fr}</p>
                      <p className="secondary-limit">{p.limits.fr}</p>
                      {p.links.map((l) => (
                        <a
                          key={l.url}
                          href={l.url}
                          className="text-link"
                          target="_blank"
                          rel="noreferrer"
                        >
                          {l.label.fr}
                          <ArrowUpRight size={16} />
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
            <section className="about" id="about">
              <div>
                <span className="eyebrow">03 — À PROPOS</span>
                <SpecimenMark />
              </div>
              <div>
                <h2>
                  Comprendre.
                  <br />
                  Assembler.
                  <br />
                  <em>Faire émerger.</em>
                </h2>
                <p>
                  Je suis Mathis, étudiant en L3 Bio-informatique à l’Université
                  Côte d’Azur. Je passe du laboratoire à l’atelier, des sciences
                  du vivant à l’informatique.
                </p>
                <p>
                  En ce moment : apprendre, observer, construire. Et trouver les
                  connexions qui ouvrent de nouvelles pistes.
                </p>
                <a
                  href={contactInfo.githubUrl}
                  className="text-link"
                  target="_blank"
                  rel="noreferrer"
                >
                  Sur GitHub
                  <ArrowUpRight size={18} />
                </a>
              </div>
            </section>
            <footer className="contact" id="contact">
              <span className="eyebrow">
                LA SUITE COMMENCE PAR UNE CONVERSATION.
              </span>
              <a className="contact-title" href={`mailto:${contactInfo.email}`}>
                Et si on
                <br />
                <em>croisait nos idées ?</em>
                <ArrowUpRight />
              </a>
              <div className="footer-links">
                <a href={`mailto:${contactInfo.email}`}>
                  {contactInfo.email}
                  <ArrowUpRight size={16} />
                </a>
                <a
                  href={contactInfo.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                  <ArrowUpRight size={16} />
                </a>
                <a
                  href={contactInfo.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                  <ArrowUpRight size={16} />
                </a>
              </div>
              <div className="footer-bottom eyebrow">
                <span>© 2026 MATHIS STEINMANN</span>
                <span>CONÇU AVEC CURIOSITÉ, À NICE.</span>
                <a href="#home">REVENIR À LA SURFACE ↑</a>
              </div>
            </footer>
          </main>
        </div>
        {active && (
          <Study
            key={active.slug}
            project={active}
            close={close}
            next={(p) => {
              history.replaceState(
                { portfolioStudy: history.state?.portfolioStudy },
                "",
                `#projet/${p.slug}`,
              );
              change(p);
            }}
          />
        )}
      </div>
    </MotionConfig>
  );
}

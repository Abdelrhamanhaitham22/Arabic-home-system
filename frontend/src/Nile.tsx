import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  copy,
  languageNames,
  isLanguage,
  type Copy,
  type Language,
} from "./languages";
import panorama from "./assets/nile.webp";
import "./Nile.css";

const paths = {
  pause: "M8 5v14M16 5v14",
  play: "M6 4v16l13-8Z",
  sun: "M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0",
  moon: "M21 13A9 9 0 0 1 11 3a9.1 9.1 0 1 0 10 10Z",
  globe:
    "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-8 10 0 20 8-10 0-20",
  arrow: "M21 12H3m7 7-7-7 7-7",
  up: "M19 19 5 5M5 16V5h11",
  register:
    "M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M3 21v-1a6 6 0 0 1 6-6h3m6 1v7m-3.5-3.5h7",
  exams:
    "M8 5H5a1 1 0 0 0-1 1v15a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-3M9 2h6q1 0 1 1v3H8V3q0-1 1-1ZM8 14l3 3 5-6",
  results: "M3 3v16q0 2 2 2h16M8 16v-4m5 4V5m5 11V9",
  teacher: "m1 9 11-5 11 5-11 5ZM5 11v6q7 5 14 0v-6m3-1v6",
  menu: "M3 5h18M3 12h18M3 19h18",
  close: "M5 5l14 14M5 19 19 5",
  plus: "M12 4v16M4 12h16",
  star: "M12 2q1 9 10 10-9 1-10 10Q11 13 2 12 11 11 12 2Z",
  home: "m2 11 10-9 10 9m-17-2v12h5v-7h4v7h5V9",
};
export function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg
      aria-hidden="true"
      className={`icon i-${name}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}

function Brand() {
  return (
    <Link className="brand" to="/" dir="rtl" lang="ar">
      <svg
        viewBox="0 0 56 56"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinejoin="round"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M4 25 28 5l24 20M9 25v17q11 0 19 7 8-7 19-7V25M28 48V31q-6-6-12-6v10q7 0 12 6 5-6 12-6V25q-6 0-12 6" />
        <path fill="var(--gold)" stroke="none" d="m28 14 5 5-5 5-5-5Z" />
      </svg>
      <span>
        بيت العربية<small lang="en">Arabic Language Center</small>
      </span>
    </Link>
  );
}

type HeaderProps = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: Copy;
};
export function LanguageOptions() {
  return Object.entries(languageNames).map(([code, name]) => (
    <option key={code} value={code} lang={code} dir="auto">
      {name}
    </option>
  ));
}

function Preferences({ language, setLanguage, t }: HeaderProps) {
  const [dark, setDark] = useState(
    () => localStorage.getItem("theme") === "dark",
  );
  const themeLabel = dark ? t.light : t.dark;
  useLayoutEffect(() => {
    const theme = dark ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [dark]);
  return (
    <div className="tools">
      <label className="language">
        <Icon name="globe" />
        <select
          aria-label={t.language}
          value={language}
          onChange={({ target }) => {
            if (isLanguage(target.value)) setLanguage(target.value);
          }}
        >
          <LanguageOptions />
        </select>
      </label>
      <button
        className="round theme"
        title={themeLabel}
        aria-label={themeLabel}
        onClick={() => setDark(!dark)}
      >
        <Icon name={dark ? "sun" : "moon"} />
      </button>
    </div>
  );
}

const routes = ["home", "register", "exams", "teacher", "results"] as const;
const studentRoutes = routes.filter(
  (route) => route !== "home" && route !== "teacher",
);
function Navigation({ t }: { t: Copy }) {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    function dismiss(event: PointerEvent) {
      if (
        event.target instanceof Element &&
        !event.target.closest(".navigation")
      )
        setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);
  return (
    <div
      className="navigation"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          menu.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        className="round menu"
        ref={menu}
        aria-controls="main-nav"
        aria-expanded={open}
        aria-label={t.navigation}
        onClick={() => setOpen(!open)}
      >
        <Icon name={open ? "close" : "menu"} />
      </button>
      <nav
        id="main-nav"
        aria-label={t.navigation}
        className={open ? "open" : ""}
      >
        {routes.map((route) => (
          <NavLink
            key={route}
            to={route === "home" ? "/" : "/" + route}
            onClick={() => setOpen(false)}
          >
            <Icon name={route} />
            {t[route]}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}

export function Header(props: HeaderProps) {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return (
    <header>
      <div className="wrap mast">
        <Brand />
        <Navigation t={props.t} key={pathname} />
        <Preferences {...props} />
      </div>
    </header>
  );
}

const vocabulary = [
  { id: "palm", ar: "نَخْلَة" },
  { id: "mosque", ar: "مَسْجِد" },
  { id: "boat", ar: "قَارِب" },
] as const;
function Scene({ t }: { t: Copy }) {
  const [active, setActive] = useState<string | null>(null);
  return (
    <div className="scene">
      <img src={panorama} fetchPriority="high" alt={t.scene} />
      {vocabulary.map(({ id, ar }) => (
        <button
          key={id}
          className={`pin pin-${id}`}
          aria-expanded={active === id}
          aria-label={`${ar} · ${t[id]}`}
          onBlur={() => setActive(null)}
          onKeyDown={(e) => {
            if (e.key === "Escape") setActive(null);
          }}
          onClick={() => setActive(active === id ? null : id)}
        >
          <Icon name="plus" />
          <span>
            <b lang="ar">{ar}</b> ·{" "}
            <bdi lang={t === copy.ar ? "ru" : undefined}>{t[id]}</bdi>
          </span>
        </button>
      ))}
    </div>
  );
}

function Hero({ t }: { t: Copy }) {
  return (
    <section className="panorama">
      <div className="wrap lead">
        <div className="copy">
          <div className="eyebrow">
            <Icon name="star" />
            {t.eyebrow}
          </div>
          <h1>
            {t.hero}
            <br />
            <em>
              {t.accent}
              <svg viewBox="0 0 200 16" aria-hidden="true">
                <path d="M3 14Q75 -7 198 10Q90 6 3 16" fill="currentColor" />
              </svg>
            </em>
          </h1>
          <p>{t.heroBody}</p>
          <div className="actions">
            <Link className="btn primary" to="/register">
              {t.start}
              <Icon name="arrow" />
            </Link>
            <Link className="btn alt" to="/results">
              <Icon name="results" />
              {t.check}
            </Link>
          </div>
        </div>
      </div>
      <Scene t={t} />
    </section>
  );
}

export function NileHome({ t }: { t: Copy }) {
  return (
    <>
      <Hero t={t} />
      <section className="wrap shortcuts">
        <h2>
          <Icon name="star" />
          {t.services}
          <Icon name="star" />
        </h2>
        <div className="services">
          {studentRoutes.map((route) => {
            const [title, description] = t.cards[route];
            return (
              <Link
                className={`service service-${route}`}
                key={route}
                to={"/" + route}
              >
                <span className="symbol">
                  <Icon name={route} />
                </span>
                <span className="details">
                  <strong>{title}</strong>
                  <small>{description}</small>
                </span>
                <Icon name="up" />
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}

export function Footer({ t }: { t: Copy }) {
  return (
    <footer>
      <div className="wrap">
        <Brand />
        <p>{t.footer}</p>
        <Link className="teacher-link" to="/teacher">
          <Icon name="teacher" />
          {t.teacher}
        </Link>
      </div>
    </footer>
  );
}

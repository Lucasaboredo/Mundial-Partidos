"use client";

import { useState, useMemo } from "react";
import { matches, Match } from "@/data/matches";
import styles from "./page.module.css";

const ALL_GROUPS = "Todos";
const groups = Array.from(new Set(matches.map((m) => m.group))).sort();

// Maps each group to a FIFA 2026 accent color class
const GROUP_ACCENT: Record<string, string> = {
  "Grupo A": styles.groupAccentA,
  "Grupo B": styles.groupAccentB,
  "Grupo C": styles.groupAccentC,
  "Grupo D": styles.groupAccentD,
  "Grupo E": styles.groupAccentE,
  "Grupo F": styles.groupAccentF,
  "Grupo G": styles.groupAccentG,
  "Grupo H": styles.groupAccentH,
  "Grupo I": styles.groupAccentI,
  "Grupo J": styles.groupAccentJ,
  "Grupo K": styles.groupAccentK,
  "Grupo L": styles.groupAccentL,
};

const CARD_ACCENT: Record<string, string> = {
  "Grupo A": "",                      // default teal
  "Grupo B": styles.cardAccentGreen,
  "Grupo C": styles.cardAccentOrange,
  "Grupo D": styles.cardAccentRed,
  "Grupo E": styles.cardAccentYellow,
  "Grupo F": styles.cardAccentTealL,
  "Grupo G": styles.cardAccentGreen,
  "Grupo H": styles.cardAccentOrange,
  "Grupo I": styles.cardAccentRed,
  "Grupo J": "",
  "Grupo K": styles.cardAccentGreen,
  "Grupo L": styles.cardAccentYellow,
};

// ─── SVG Icons ───────────────────────────────────────────────
const IconClock = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
  </svg>
);

const IconMapPin = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
  </svg>
);

const IconSearch = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="17" height="17">
    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);

const IconCalendar = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
);

const IconTrophy = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.heroIcon}>
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/>
    <path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/>
    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/>
    <path d="M18 2H6v7a6 6 0 0 0 12 0V2z"/>
  </svg>
);

// ─── MatchCard ────────────────────────────────────────────────
function MatchCard({ match }: { match: Match }) {
  const accentClass = CARD_ACCENT[match.group] ?? "";
  return (
    <article className={`${styles.card} ${accentClass}`}>
      {/* Meta: date + time */}
      <div className={styles.cardMeta}>
        <div className={styles.metaRow}>
          <span className={`${styles.metaChip} ${styles.metaDate}`}>
            <IconCalendar />
            {match.date}
          </span>
          <span className={styles.metaDividerDot} />
          <span className={styles.metaChip}>
            <IconClock />
            {match.time} hs
          </span>
        </div>
      </div>

      {/* Teams */}
      <div className={styles.cardTeams}>
        {/* Home */}
        <div className={styles.team}>
          <div className={styles.flagWrapper}>
            <img
              src={match.homeFlag}
              alt={`Bandera de ${match.homeTeam}`}
              className={styles.flagImg}
              loading="lazy"
            />
          </div>
          <span className={styles.teamName}>{match.homeTeam}</span>
        </div>

        {/* VS */}
        <div className={styles.vsSeparator}>
          <span className={styles.vsText}>VS</span>
        </div>

        {/* Away */}
        <div className={styles.team}>
          <div className={styles.flagWrapper}>
            <img
              src={match.awayFlag}
              alt={`Bandera de ${match.awayTeam}`}
              className={styles.flagImg}
              loading="lazy"
            />
          </div>
          <span className={styles.teamName}>{match.awayTeam}</span>
        </div>
      </div>

      {/* Footer */}
      <div className={styles.cardFooter}>
        <span className={styles.groupTag}>{match.group}</span>
        <span className={styles.locationTag}>
          <IconMapPin />
          {match.city}
        </span>
      </div>
    </article>
  );
}

// ─── GroupSection ─────────────────────────────────────────────
function GroupSection({ name, matchList }: { name: string; matchList: Match[] }) {
  const accentClass = GROUP_ACCENT[name] ?? "";
  return (
    <section className={styles.groupSection}>
      <div className={`${styles.groupHeader} ${accentClass}`}>
        <h2 className={styles.groupLabel}>{name}</h2>
        <div className={styles.groupDivider} />
        <span className={styles.groupCount}>{matchList.length} partidos</span>
      </div>
      <div className={styles.matchesGrid}>
        {matchList.map((match, i) => (
          <MatchCard key={i} match={match} />
        ))}
      </div>
    </section>
  );
}

// ─── Main Page ────────────────────────────────────────────────
export default function FixturePage() {
  const [search, setSearch] = useState("");
  const [activeGroup, setActiveGroup] = useState(ALL_GROUPS);

  const filtered = useMemo(() => {
    let result = matches;
    if (activeGroup !== ALL_GROUPS) {
      result = result.filter((m) => m.group === activeGroup);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (m) =>
          m.homeTeam.toLowerCase().includes(q) ||
          m.awayTeam.toLowerCase().includes(q)
      );
    }
    const grouped: Record<string, Match[]> = {};
    result.forEach((m) => {
      if (!grouped[m.group]) grouped[m.group] = [];
      grouped[m.group].push(m);
    });
    return grouped;
  }, [search, activeGroup]);

  const totalShown = Object.values(filtered).reduce((a, b) => a + b.length, 0);

  return (
    <div className={styles.page}>
      {/* ── Hero ── */}
      <header className={styles.hero}>
        {/* Organic color blobs */}
        <div className={styles.heroBlob1} aria-hidden="true" />
        <div className={styles.heroBlob2} aria-hidden="true" />
        <div className={styles.heroBlob3} aria-hidden="true" />

        <div className={styles.heroInner}>
          <div className={styles.heroBadge}>
            <IconTrophy />
            FIFA World Cup 2026 · USA · México · Canadá
          </div>
          <h1 className={styles.heroTitle}>
            <span className={styles.wordFixture}>Fixture </span>
            <span className={styles.wordDel}>del </span>
            <span className={styles.wordMundial}>Mundial</span>
          </h1>
          <p className={styles.heroSub}>
            Consultá fechas, horarios, sedes y partidos por grupo
          </p>
          <div className={styles.heroStats}>
            <div className={styles.heroStat}>
              <span className={styles.heroStatNum}>48</span>
              <span className={styles.heroStatLabel}>Equipos</span>
            </div>
            <div className={styles.heroStat}>
              <span className={styles.heroStatNum}>12</span>
              <span className={styles.heroStatLabel}>Grupos</span>
            </div>
            <div className={styles.heroStat}>
              <span className={styles.heroStatNum}>72</span>
              <span className={styles.heroStatLabel}>Partidos</span>
            </div>
            <div className={styles.heroStat}>
              <span className={styles.heroStatNum}>3</span>
              <span className={styles.heroStatLabel}>Sedes</span>
            </div>
          </div>
        </div>
      </header>

      {/* ── FIFA Color Stripe ── */}
      <div className={styles.colorStripe} aria-hidden="true">
        <span /><span /><span /><span /><span />
      </div>

      {/* ── Controls ── */}
      <div className={styles.controls}>
        <div className={styles.controlsTop}>
          <div className={styles.searchWrapper}>
            <span className={styles.searchIcon}>
              <IconSearch />
            </span>
            <input
              id="search-country"
              type="search"
              placeholder="Buscar por país…"
              className={styles.searchInput}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck={false}
            />
          </div>
        </div>

        <div className={styles.filterStrip}>
          <div className={styles.filterScroll} role="group" aria-label="Filtrar por grupo">
            <button
              className={`${styles.filterBtn} ${activeGroup === ALL_GROUPS ? styles.filterBtnActive : ""}`}
              onClick={() => setActiveGroup(ALL_GROUPS)}
            >
              Todos
            </button>
            {groups.map((g) => (
              <button
                key={g}
                className={`${styles.filterBtn} ${activeGroup === g ? styles.filterBtnActive : ""}`}
                onClick={() => setActiveGroup(g)}
              >
                {g}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Content ── */}
      <main className={styles.content}>
        {totalShown === 0 ? (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>🔎</div>
            <p className={styles.emptyTitle}>No se encontraron partidos</p>
            <p className={styles.emptyMsg}>
              Intentá con otro nombre de país o limpiá el buscador.
            </p>
          </div>
        ) : (
          Object.entries(filtered).map(([groupName, groupMatches]) => (
            <GroupSection key={groupName} name={groupName} matchList={groupMatches} />
          ))
        )}
      </main>
    </div>
  );
}

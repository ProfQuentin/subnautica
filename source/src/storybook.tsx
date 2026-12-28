// Le livre d'histoire : avertissement spoiler d'abord (rien n'est révélé
// avant acceptation), puis couverture par jeu, sommaire, chapitres
// illustrés un par un, progression et reprise de lecture en local.
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { GameId } from "./data";
import { STORIES, type Chapter, type StoryImage, type StoryLink } from "./story";
import { IMAGES } from "./images";

type Lang = "fr" | "en";

const PALETTE: Record<GameId, { accent: string; deep: string; glow: string; code: string }> = {
  s1: { accent: "#19d3e6", deep: "#03263f", glow: "rgba(64,224,255,0.5)", code: "4546B" },
  bz: { accent: "#aee9ff", deep: "#0a2e47", glow: "rgba(210,245,255,0.55)", code: "SECTOR ZERO" },
  s2: { accent: "#c478ff", deep: "#160a33", glow: "rgba(196,120,255,0.5)", code: "PROTEUS" },
};

const L = {
  fr: {
    spoilerKicker: "Livre fermé · aucun spoiler affiché",
    spoilerTitle: "Attention, spoilers !",
    spoilerText: "Ce livre raconte toute l'histoire du jeu, chapitre par chapitre, fins comprises : personnages, révélations, créatures et lieux que tu n'as peut-être pas encore découverts. Si tu n'as pas terminé le jeu, referme ce livre et reviens après — l'océan garde ses secrets.",
    spoilerReveal: "Je veux les spoilers, ouvrir le livre",
    spoilerNote: "Ton choix et ton chapitre sont gardés sur cet appareil pour reprendre ta lecture. Tu pourras refermer le livre à tout moment.",
    chapters: "chapitres", reading: "min de lecture", start: "Commencer la lecture", resume: "Reprendre au chapitre",
    sommaire: "Sommaire", chapter: "Chapitre", prev: "Chapitre précédent", next: "Chapitre suivant",
    backSommaire: "Retour au sommaire", closeBook: "Refermer le livre (masquer les spoilers)",
    explore: "Explorer dans le site", end: "Fin du livre", endText: "Tu as lu toute l'histoire de ce jeu. Les autres livres t'attendent dans les onglets des jeux, en haut de la page.",
    progress: "Progression de lecture", official: "Image officielle du jeu",
  },
  en: {
    spoilerKicker: "Book closed · no spoilers shown",
    spoilerTitle: "Spoiler warning!",
    spoilerText: "This book tells the game's whole story, chapter by chapter, endings included: characters, revelations, creatures and places you may not have discovered yet. If you haven't finished the game, close this book and come back later — the ocean keeps its secrets.",
    spoilerReveal: "I want the spoilers, open the book",
    spoilerNote: "Your choice and chapter are kept on this device so you can resume reading. You can close the book again at any time.",
    chapters: "chapters", reading: "min read", start: "Start reading", resume: "Resume at chapter",
    sommaire: "Contents", chapter: "Chapter", prev: "Previous chapter", next: "Next chapter",
    backSommaire: "Back to contents", closeBook: "Close the book (hide spoilers)",
    explore: "Explore in the site", end: "End of the book", endText: "You have read this game's whole story. The other books await in the game tabs at the top of the page.",
    progress: "Reading progress", official: "Official in-game image",
  },
} as const;

function imgUrl(path: string): string | null {
  return IMAGES[path] ?? null;
}

function Figure({ image, lang, accent }: { image: StoryImage; lang: Lang; accent: string }) {
  const src = imgUrl(image.img);
  if (!src) return null;
  const caption = lang === "fr" ? image.captionFr : image.captionEn;
  return (
    <figure className="my-7 overflow-hidden rounded-2xl border border-[var(--border)] bg-[#02182b]/60 shadow-[0_18px_40px_rgba(0,10,25,0.45)]">
      {image.kind === "scene" ? (
        <img src={src} alt={caption} loading="lazy" className="aspect-[16/9] w-full object-cover" />
      ) : (
        <div className="ocean-bg relative flex items-center justify-center px-6 py-5">
          <div aria-hidden className="absolute inset-0" style={{ background: `radial-gradient(60% 80% at 50% 45%, ${accent}33, transparent 70%)` }} />
          <img src={src} alt={caption} loading="lazy" className="relative max-h-64 w-full object-contain drop-shadow-[0_16px_28px_rgba(0,10,25,0.6)] sm:max-h-80" />
        </div>
      )}
      <figcaption className="flex items-start gap-2 px-4 py-3 text-sm leading-snug text-cyan-50/85">
        <span aria-hidden className="mt-0.5 shrink-0" style={{ color: accent }}>◎</span>
        <span>{caption}</span>
      </figcaption>
    </figure>
  );
}

export function StoryBook({ game, lang, onLink }: { game: GameId; lang: Lang; onLink: (link: StoryLink) => void }) {
  const t = L[lang];
  const story = STORIES[game];
  const palette = PALETTE[game];
  const topRef = useRef<HTMLDivElement>(null);
  const articleRef = useRef<HTMLElement>(null);

  const [opened, setOpened] = useState<boolean>(() => localStorage.getItem(`sub-book-open-${game}`) === "1");
  const [mode, setMode] = useState<"cover" | "chapter">("cover");
  const [chapterIdx, setChapterIdx] = useState<number>(() => {
    const saved = Number(localStorage.getItem(`sub-book-chapter-${game}`) ?? "0");
    return Number.isFinite(saved) ? Math.min(Math.max(saved, 0), story.chapters.length - 1) : 0;
  });
  const [sommaireOpen, setSommaireOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);

  const chapter: Chapter = story.chapters[chapterIdx] ?? story.chapters[0]!;
  const minutes = useMemo(() => {
    const words = story.chapters.reduce(
      (sum, ch) => sum + (lang === "fr" ? ch.paragraphsFr : ch.paragraphsEn).join(" ").split(/\s+/).length,
      0,
    );
    return Math.max(1, Math.round(words / 190));
  }, [story, lang]);

  const scrollToBook = useCallback(() => {
    window.requestAnimationFrame(() => {
      const el = topRef.current;
      if (!el) return;
      const y = el.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top: Math.max(y, 0), behavior: "instant" as ScrollBehavior });
    });
  }, []);

  const openChapter = useCallback((idx: number) => {
    const clamped = Math.min(Math.max(idx, 0), story.chapters.length - 1);
    setChapterIdx(clamped);
    localStorage.setItem(`sub-book-chapter-${game}`, String(clamped));
    setMode("chapter");
    setSommaireOpen(false);
    setScrollPct(0);
    scrollToBook();
  }, [game, story.chapters.length, scrollToBook]);

  // Barre de progression : avancement dans le chapitre + place du chapitre
  // dans le livre, pour sentir où on en est dans l'histoire entière.
  useEffect(() => {
    if (mode !== "chapter" || !opened) return;
    const onScroll = () => {
      const el = articleRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(rect.height - window.innerHeight * 0.6, 1);
      const done = Math.min(Math.max(-rect.top + 120, 0), total);
      setScrollPct(done / total);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [mode, opened, chapterIdx]);

  const bookPct = Math.round(((chapterIdx + scrollPct) / story.chapters.length) * 100);

  /* ---------- Avertissement spoiler : rien n'est révélé avant ---------- */
  if (!opened) {
    return (
      <div ref={topRef} className="mx-auto mt-6 max-w-3xl">
        <div
          className="relative overflow-hidden rounded-[26px] border border-amber-300/40 px-5 py-10 text-center shadow-[0_24px_60px_rgba(0,10,25,0.55)] sm:px-10 sm:py-14"
          style={{ background: `radial-gradient(90% 70% at 50% 0%, ${palette.glow}, transparent 60%), linear-gradient(180deg, ${palette.deep}, #02182b)` }}
          role="alert"
        >
          {/* Anneaux PDA abstraits, aucune image du jeu : zéro spoiler visuel */}
          <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="h-72 w-72 rounded-full border border-white/10" />
            <div className="absolute h-52 w-52 rounded-full border" style={{ borderColor: `${palette.accent}55` }} />
            <div className="absolute h-32 w-32 rounded-full border border-amber-300/40" />
          </div>
          <div className="relative">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-cyan-100/80">{t.spoilerKicker}</p>
            <p aria-hidden className="mt-5 text-5xl">⚠</p>
            <h3 className="mt-3 text-3xl tracking-wide text-amber-100 sm:text-4xl">{t.spoilerTitle}</h3>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-cyan-50/95 sm:text-lg">{t.spoilerText}</p>
            <button
              type="button"
              onClick={() => { setOpened(true); localStorage.setItem(`sub-book-open-${game}`, "1"); setMode("cover"); scrollToBook(); }}
              className="mt-7 rounded-full bg-gradient-to-r from-amber-300 to-orange-400 px-6 py-3 font-bold text-[#2e1a02] shadow-[0_10px_30px_rgba(251,191,36,0.35)]"
            >
              {t.spoilerReveal} →
            </button>
            <p className="mx-auto mt-4 max-w-md text-sm text-cyan-100/70">{t.spoilerNote}</p>
          </div>
        </div>
      </div>
    );
  }

  const sommaire = (
    <nav aria-label={t.sommaire} className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[#02182b]/70">
      <p className="border-b border-[var(--border)] px-5 py-3 text-[11px] font-bold uppercase tracking-[0.22em]" style={{ color: palette.accent }}>
        {t.sommaire} · {story.chapters.length} {t.chapters}
      </p>
      <ol>
        {story.chapters.map((ch, i) => (
          <li key={ch.titleFr} className="border-b border-white/5 last:border-b-0">
            <button
              type="button"
              onClick={() => openChapter(i)}
              aria-current={mode === "chapter" && i === chapterIdx ? "true" : undefined}
              className={`flex w-full items-baseline gap-3 px-5 py-3.5 text-left transition-colors hover:bg-white/5 ${mode === "chapter" && i === chapterIdx ? "bg-white/10" : ""}`}
            >
              <span className="font-game shrink-0 text-sm" style={{ color: palette.accent }}>{String(i + 1).padStart(2, "0")}</span>
              <span className="min-w-0">
                <span className="block font-semibold leading-snug text-cyan-50">{lang === "fr" ? ch.titleFr : ch.titleEn}</span>
                <span className="mt-0.5 block text-xs text-cyan-100/60">{lang === "fr" ? ch.kickerFr : ch.kickerEn}</span>
              </span>
              {i < chapterIdx && <span aria-hidden className="ml-auto shrink-0 text-sm" style={{ color: palette.accent }}>✓</span>}
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );

  /* ---------- Couverture + sommaire ---------- */
  if (mode === "cover") {
    const cover = imgUrl(story.coverImg);
    return (
      <div ref={topRef} className="mx-auto mt-6 max-w-4xl">
        <div className="relative overflow-hidden rounded-[26px] border border-[var(--border)] shadow-[0_24px_60px_rgba(0,10,25,0.55)]">
          {cover && <img src={cover} alt={lang === "fr" ? story.coverCaptionFr : story.coverCaptionEn} className="absolute inset-0 h-full w-full object-cover" />}
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#02182b] via-[#02182b]/55 to-transparent" />
          <div className="relative flex min-h-[430px] flex-col justify-end px-5 pb-7 pt-40 sm:min-h-[500px] sm:px-10 sm:pb-10">
            <p className="text-[11px] font-bold uppercase tracking-[0.24em]" style={{ color: palette.accent }}>
              PDA · {palette.code} · {story.chapters.length} {t.chapters} · ≈ {minutes} {t.reading}
            </p>
            <h3 className="mt-3 max-w-2xl text-4xl leading-[1.05] tracking-wide text-white drop-shadow-[0_4px_18px_rgba(0,10,25,0.8)] sm:text-6xl">
              {lang === "fr" ? story.titleFr : story.titleEn}
            </h3>
            <p className="font-game mt-3 text-base tracking-wide text-cyan-100 sm:text-lg">{lang === "fr" ? story.subtitleFr : story.subtitleEn}</p>
            <p className="book-text mt-4 max-w-2xl text-base leading-relaxed text-cyan-50/95 sm:text-lg">
              {lang === "fr" ? story.introFr : story.introEn}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => openChapter(chapterIdx)}
                className="rounded-full px-6 py-3 font-bold text-[#02182b] shadow-[0_10px_30px_rgba(0,10,25,0.5)]"
                style={{ background: `linear-gradient(90deg, #ffffff, ${palette.accent})` }}
              >
                {chapterIdx > 0 ? `${t.resume} ${chapterIdx + 1}` : t.start} →
              </button>
              <span className="text-xs font-semibold text-cyan-100/80">{lang === "fr" ? story.coverCaptionFr : story.coverCaptionEn}</span>
            </div>
          </div>
        </div>
        <div className="mt-5">{sommaire}</div>
        <div className="mt-5 text-center">
          <button
            type="button"
            onClick={() => { setOpened(false); localStorage.removeItem(`sub-book-open-${game}`); scrollToBook(); }}
            className="rounded-full border border-[var(--border)] px-5 py-2 text-sm font-semibold text-cyan-50/90 hover:bg-white/10"
          >
            {t.closeBook}
          </button>
        </div>
      </div>
    );
  }

  /* ---------- Chapitre ---------- */
  const paragraphs = lang === "fr" ? chapter.paragraphsFr : chapter.paragraphsEn;
  const [firstImage, secondImage] = chapter.images;
  const isLast = chapterIdx === story.chapters.length - 1;

  return (
    <div ref={topRef} className="mx-auto mt-4 max-w-3xl">
      {/* Barre de lecture collante : sommaire, chapitre, progression */}
      <div className="sticky top-[64px] z-30 -mx-1 rounded-2xl border border-[var(--border)] bg-[#02182b]/90 px-3 py-2 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setSommaireOpen(!sommaireOpen)} aria-expanded={sommaireOpen} className="shrink-0 rounded-full border border-[var(--border)] px-3.5 py-1.5 text-sm font-bold text-cyan-50 hover:bg-white/10">
            ☰ {t.sommaire}
          </button>
          <p className="min-w-0 flex-1 truncate text-sm font-semibold text-cyan-50/90">
            {t.chapter} {chapterIdx + 1}/{story.chapters.length} · {lang === "fr" ? chapter.titleFr : chapter.titleEn}
          </p>
          <span className="shrink-0 text-sm font-bold" style={{ color: palette.accent }}>{bookPct} %</span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-label={t.progress} aria-valuenow={bookPct} aria-valuemin={0} aria-valuemax={100}>
          <div className="h-full rounded-full transition-[width] duration-200" style={{ width: `${bookPct}%`, background: `linear-gradient(90deg, ${palette.accent}, #ffffff)` }} />
        </div>
        {sommaireOpen && <div className="mt-3 max-h-[55vh] overflow-y-auto">{sommaire}</div>}
      </div>

      <article ref={articleRef} className="mt-6 rounded-[26px] border border-[var(--border)] bg-[#03263f]/80 px-5 py-8 shadow-[0_24px_60px_rgba(0,10,25,0.5)] sm:px-10 sm:py-12">
        <p className="text-center text-[11px] font-bold uppercase tracking-[0.24em]" style={{ color: palette.accent }}>
          {lang === "fr" ? chapter.kickerFr : chapter.kickerEn}
        </p>
        <p className="font-game mt-4 text-center text-sm tracking-[0.3em] text-cyan-100/70">
          {t.chapter.toUpperCase()} {chapterIdx + 1}
        </p>
        <h3 className="mt-2 text-center text-3xl leading-tight tracking-wide text-white sm:text-[2.6rem] sm:leading-[1.1]">
          {lang === "fr" ? chapter.titleFr : chapter.titleEn}
        </h3>
        <div aria-hidden className="mx-auto mt-5 flex items-center justify-center gap-2">
          <span className="h-px w-12" style={{ background: palette.accent }} />
          <span className="h-2 w-2 rotate-45" style={{ background: palette.accent }} />
          <span className="h-px w-12" style={{ background: palette.accent }} />
        </div>

        {firstImage && <Figure image={firstImage} lang={lang} accent={palette.accent} />}

        <div className="book-text text-[1.075rem] leading-[1.85] text-cyan-50/95 sm:text-lg">
          {paragraphs.map((para, i) => (
            <div key={i}>
              <p className={i === 0 ? "book-dropcap" : "mt-5"}>{para}</p>
              {i === 1 && secondImage && <Figure image={secondImage} lang={lang} accent={palette.accent} />}
              {i === paragraphs.length - 2 && chapter.journal && (
                <aside className="my-7 rounded-2xl border border-dashed px-5 py-4" style={{ borderColor: `${palette.accent}88`, background: "rgba(2,24,43,0.65)" }}>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: palette.accent }}>
                    ▣ {lang === "fr" ? chapter.journal.labelFr : chapter.journal.labelEn}
                  </p>
                  <p className="mt-2 text-base italic leading-relaxed text-cyan-50/95">
                    {lang === "fr" ? chapter.journal.textFr : chapter.journal.textEn}
                  </p>
                </aside>
              )}
            </div>
          ))}
        </div>

        <div aria-hidden className="mx-auto mt-9 flex items-center justify-center gap-2">
          <span className="h-px w-12 bg-white/20" />
          <span className="h-2 w-2 rotate-45 bg-white/40" />
          <span className="h-px w-12 bg-white/20" />
        </div>

        <p className="mt-6 flex flex-wrap items-center justify-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-100/60">{t.explore} :</span>
          {chapter.links.map((link) => (
            <button
              key={link.label}
              type="button"
              onClick={() => onLink(link)}
              className="rounded-full border px-3.5 py-1.5 text-sm font-semibold text-cyan-50 hover:bg-white/10"
              style={{ borderColor: `${palette.accent}99` }}
            >
              {link.label} →
            </button>
          ))}
        </p>
      </article>

      {/* Navigation précédent / suivant */}
      <div className="mt-5 grid grid-cols-2 gap-3 pb-4">
        <button
          type="button"
          disabled={chapterIdx === 0}
          onClick={() => openChapter(chapterIdx - 1)}
          className="rounded-2xl border border-[var(--border)] bg-[#02182b]/70 px-4 py-4 text-left font-bold text-cyan-50 enabled:hover:bg-white/10 disabled:opacity-35"
        >
          <span aria-hidden>←</span> {t.prev}
          {chapterIdx > 0 && (
            <span className="mt-1 block truncate text-sm font-semibold text-cyan-100/70">
              {lang === "fr" ? story.chapters[chapterIdx - 1]?.titleFr : story.chapters[chapterIdx - 1]?.titleEn}
            </span>
          )}
        </button>
        {isLast ? (
          <button
            type="button"
            onClick={() => { setMode("cover"); scrollToBook(); }}
            className="rounded-2xl px-4 py-4 text-right font-bold text-[#02182b]"
            style={{ background: `linear-gradient(90deg, #ffffff, ${palette.accent})` }}
          >
            {t.end} <span aria-hidden>✦</span>
            <span className="mt-1 block text-sm font-semibold opacity-80">{t.backSommaire}</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => openChapter(chapterIdx + 1)}
            className="rounded-2xl px-4 py-4 text-right font-bold text-[#02182b] shadow-[0_10px_30px_rgba(0,10,25,0.45)]"
            style={{ background: `linear-gradient(90deg, #ffffff, ${palette.accent})` }}
          >
            {t.next} <span aria-hidden>→</span>
            <span className="mt-1 block truncate text-sm font-semibold opacity-80">
              {lang === "fr" ? story.chapters[chapterIdx + 1]?.titleFr : story.chapters[chapterIdx + 1]?.titleEn}
            </span>
          </button>
        )}
      </div>
      {isLast && <p className="book-text pb-6 text-center text-base italic text-cyan-50/85">{t.endText}</p>}
      <div className="pb-10 text-center">
        <button type="button" onClick={() => { setMode("cover"); scrollToBook(); }} className="rounded-full border border-[var(--border)] px-5 py-2 text-sm font-semibold text-cyan-50/90 hover:bg-white/10">
          {t.backSommaire}
        </button>{" "}
        <button
          type="button"
          onClick={() => { setOpened(false); localStorage.removeItem(`sub-book-open-${game}`); setMode("cover"); scrollToBook(); }}
          className="rounded-full border border-[var(--border)] px-5 py-2 text-sm font-semibold text-cyan-50/90 hover:bg-white/10"
        >
          {t.closeBook}
        </button>
      </div>
    </div>
  );
}

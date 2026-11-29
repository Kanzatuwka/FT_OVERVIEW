import { useEffect, useState } from 'react';
import { ArrowUp, ArrowUpRight, Maximize2 } from 'lucide-react';
import { InfographicModal } from './components/InfographicModal';
import { Language, ROADMAP_CONTENT } from './data/roadmapData';

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'ru';
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get('lang');
  if (urlLang === 'de' || urlLang === 'ru') return urlLang;

  try {
    const saved = window.localStorage.getItem('roadmap_lang');
    if (saved === 'de' || saved === 'ru') return saved;
  } catch {
    // Ignore storage access restrictions
  }
  return 'ru';
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const [modalOpen, setModalOpen] = useState(false);
  const [imageError, setImageError] = useState<Record<Language, boolean>>({
    ru: false,
    de: false,
  });

  const content = ROADMAP_CONTENT[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem('roadmap_lang', lang);
    } catch {
      // Ignore storage errors
    }

    const url = new URL(window.location.href);
    url.searchParams.set('lang', lang);
    window.history.replaceState({}, '', url.toString());
  }, [lang]);

  const handleLanguageChange = (nextLang: Language) => {
    setLang(nextLang);
  };

  return (
    <div id="top" className="min-h-screen bg-[#f8f7f4] text-[#171b1c]">
      {/* Top Bar: strict 3-zone contract */}
      <header className="sticky top-0 z-40 border-b border-stone-200/90 bg-[#f8f7f4]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-8 px-4 py-3 sm:px-8">
          <a
            href="#top"
            className="font-serif text-lg font-semibold tracking-tight text-[#171b1c] whitespace-nowrap shrink-0"
          >
            {content.brandTitle}
          </a>

          <nav
            aria-label={lang === 'ru' ? 'Разделы' : 'Abschnitte'}
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-stone-600"
          >
            <a
              href="#infographic"
              className="transition-colors hover:text-[#1f5d63] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              {content.nav.infographic}
            </a>
            <a
              href="#section-1"
              className="transition-colors hover:text-[#1f5d63] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              {content.nav.section1}
            </a>
            <a
              href="#section-2"
              className="transition-colors hover:text-[#1f5d63] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              {content.nav.section2}
            </a>
            <a
              href="#section-3"
              className="transition-colors hover:text-[#1f5d63] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              {content.nav.section3}
            </a>
            <a
              href="#section-4"
              className="transition-colors hover:text-[#1f5d63] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              {content.nav.section4}
            </a>
          </nav>

          <div
            role="group"
            aria-label={lang === 'ru' ? 'Переключатель языка' : 'Sprachauswahl'}
            className="inline-flex items-center rounded-lg border border-stone-300 bg-white p-0.5 shrink-0"
          >
            <button
              type="button"
              onClick={() => handleLanguageChange('ru')}
              aria-pressed={lang === 'ru'}
              className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-semibold tracking-wide transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f5d63] ${
                lang === 'ru'
                  ? 'bg-[#17262a] text-white'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              RU · Русский
            </button>
            <button
              type="button"
              onClick={() => handleLanguageChange('de')}
              aria-pressed={lang === 'de'}
              className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-semibold tracking-wide transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f5d63] ${
                lang === 'de'
                  ? 'bg-[#17262a] text-white'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              DE · Deutsch
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1320px] px-4 py-10 sm:px-8 lg:py-14">
        {/* Editorial Hero */}
        <section className="border-b border-stone-300/80 pb-10 lg:pb-12">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wide text-stone-500">
            <span>{content.hero.kicker}</span>
            <span aria-hidden="true">·</span>
            <span>3G / 4G / 5G · Automotive · Web QA</span>
          </div>

          <h1 className="mt-4 max-w-4xl font-serif text-3xl font-semibold leading-[1.12] tracking-tight text-[#171b1c] text-balance sm:text-5xl">
            {content.hero.title}
          </h1>

          <p className="mt-4 max-w-3xl text-base font-medium text-[#1f5d63] sm:text-lg">
            {content.hero.subtitle}
          </p>

          <p className="mt-5 max-w-prose text-[15px] leading-[1.7] text-stone-700 sm:text-base">
            {content.hero.lead}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#17262a] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1f5d63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f5d63] whitespace-nowrap shrink-0"
            >
              <Maximize2 className="h-4 w-4" aria-hidden="true" />
              <span>{content.hero.openInfographic}</span>
            </button>
            <a
              href="#section-1"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-5 py-2.5 text-sm font-medium text-stone-800 transition-colors hover:border-stone-400 hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f5d63] whitespace-nowrap shrink-0"
            >
              <span>{content.hero.jumpToDetails}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* Main 2-Column Asymmetric Exhibition Grid */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:mt-12 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Column: Visual Infographic Plate */}
          <aside
            id="infographic"
            className="scroll-mt-24 lg:sticky lg:top-24 lg:col-span-5"
          >
            <figure className="rounded-xl border border-stone-200 bg-white p-4 shadow-sm sm:p-5">
              <div className="mb-3 flex items-center justify-between gap-4">
                <span className="text-xs font-semibold tracking-wider text-stone-500 uppercase">
                  {content.infographic.figureLabel}
                </span>
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-[#1f5d63] transition-colors hover:text-[#17262a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f5d63] whitespace-nowrap shrink-0"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{content.infographic.zoomButton}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setModalOpen(true)}
                aria-label={`${content.infographic.zoomButton}: ${content.infographic.imageAlt}`}
                className="group relative block w-full overflow-hidden rounded-lg bg-[#162124] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f5d63]"
              >
                {!imageError[lang] ? (
                  <img
                    key={content.infographic.imagePath}
                    src={content.infographic.imagePath}
                    alt={content.infographic.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setImageError((prev) => ({
                        ...prev,
                        [lang]: true,
                      }))
                    }
                    className="h-auto w-full object-contain transition-transform duration-200 group-hover:scale-[1.01]"
                  />
                ) : (
                  <div className="flex aspect-[9/16] w-full flex-col items-center justify-center bg-[#162124] p-8 text-center text-stone-200">
                    <p className="font-serif text-2xl font-semibold">
                      {content.infographic.fallbackTitle}
                    </p>
                    <p className="mt-2 text-sm text-stone-400">
                      {content.infographic.fallbackNote}
                    </p>
                  </div>
                )}
              </button>

              <figcaption className="mt-3.5 text-xs leading-relaxed text-stone-600">
                {content.infographic.caption}
              </figcaption>
            </figure>
          </aside>

          {/* Right Column: Detailed Editorial Roadmap from info.txt */}
          <div className="space-y-14 lg:col-span-7">
            {/* Section 1: Field Testing Positions */}
            <section id="section-1" className="scroll-mt-24">
              <header className="border-b border-stone-300 pb-4">
                <p className="text-xs font-semibold tracking-widest text-[#1f5d63] tabular-nums">
                  {content.sections.s1.number}
                </p>
                <h2 className="mt-1.5 font-serif text-2xl font-semibold leading-snug text-[#171b1c] text-balance sm:text-3xl">
                  {content.sections.s1.title}
                </h2>
              </header>

              <div className="mt-6 divide-y divide-stone-200">
                {content.sections.s1.roles.map((role, idx) => (
                  <article key={role.id} className="py-6 first:pt-2 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-lg font-semibold leading-snug text-[#171b1c]">
                        <span className="mr-2 font-mono text-sm font-medium text-stone-400 tabular-nums">
                          1.{idx + 1}
                        </span>
                        {role.title}
                      </h3>
                    </div>
                    <p className="mt-1 text-xs font-medium text-stone-500">
                      {role.infographicSummary}
                    </p>

                    <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-12 sm:gap-6">
                      <div className="sm:col-span-7">
                        <dt className="text-xs font-semibold tracking-wide text-stone-500 uppercase">
                          {role.taskFocusLabel}
                        </dt>
                        <dd className="mt-1 text-[15px] leading-[1.65] text-stone-700">
                          {role.taskFocus}
                        </dd>
                      </div>
                      <div className="sm:col-span-5">
                        <dt className="text-xs font-semibold tracking-wide text-[#1f5d63] uppercase">
                          {role.fitLabel}
                        </dt>
                        <dd className="mt-1 text-[15px] leading-[1.65] text-stone-800">
                          {role.fitReason}
                        </dd>
                      </div>
                    </dl>
                  </article>
                ))}
              </div>
            </section>

            {/* Section 2: Entry into Web QA */}
            <section id="section-2" className="scroll-mt-24 border-t border-stone-300 pt-10">
              <header className="border-b border-stone-300 pb-4">
                <p className="text-xs font-semibold tracking-widest text-[#1f5d63] tabular-nums">
                  {content.sections.s2.number}
                </p>
                <h2 className="mt-1.5 font-serif text-2xl font-semibold leading-snug text-[#171b1c] text-balance sm:text-3xl">
                  {content.sections.s2.title}
                </h2>
              </header>

              <div className="mt-6 space-y-6">
                {content.sections.s2.pillars.map((pillar) => (
                  <article
                    key={pillar.id}
                    className="rounded-xl border border-stone-200 bg-white p-5 sm:p-6"
                  >
                    <h3 className="text-lg font-semibold leading-snug text-[#171b1c]">
                      {pillar.title}
                    </h3>
                    <div className="mt-4 space-y-3">
                      {pillar.details.map((detail, idx) => (
                        <div key={idx} className="text-[15px] leading-[1.65] text-stone-700">
                          {detail.label ? (
                            <p>
                              <strong className="font-semibold text-[#171b1c]">
                                {detail.label}:{' '}
                              </strong>
                              <span className="tabular-nums">{detail.text}</span>
                            </p>
                          ) : (
                            <p>{detail.text}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* Section 3: Next Career Promotion */}
            <section id="section-3" className="scroll-mt-24 border-t border-stone-300 pt-10">
              <header className="border-b border-stone-300 pb-4">
                <p className="text-xs font-semibold tracking-widest text-[#1f5d63] tabular-nums">
                  {content.sections.s3.number}
                </p>
                <h2 className="mt-1.5 font-serif text-2xl font-semibold leading-snug text-[#171b1c] text-balance sm:text-3xl">
                  {content.sections.s3.title}
                </h2>
              </header>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {content.sections.s3.items.map((item) => (
                  <article
                    key={item.id}
                    className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-5 sm:p-6"
                  >
                    <div>
                      <p className="text-xs font-medium text-stone-500">
                        {content.sections.s3.fromLabel} · {item.infographicHint}
                      </p>
                      <h3 className="mt-2 text-lg font-semibold leading-snug text-[#171b1c]">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-[15px] leading-[1.65] text-stone-700">
                        {item.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* Section 4: What to Update Right Now */}
            <section id="section-4" className="scroll-mt-24 border-t border-stone-300 pt-10">
              <header className="border-b border-stone-300 pb-4">
                <p className="text-xs font-semibold tracking-widest text-[#1f5d63] tabular-nums">
                  {content.sections.s4.number}
                </p>
                <h2 className="mt-1.5 font-serif text-2xl font-semibold leading-snug text-[#171b1c] text-balance sm:text-3xl">
                  {content.sections.s4.title}
                </h2>
              </header>

              <div className="mt-6 divide-y divide-stone-200">
                {content.sections.s4.items.map((item) => (
                  <article key={item.id} className="py-5 first:pt-2 last:pb-0">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-sm font-semibold text-[#1f5d63] tabular-nums">
                        {item.index}
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-lg font-semibold leading-snug text-[#171b1c]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs font-medium text-stone-500">
                          {item.infographicHint}
                        </p>
                        <p className="mt-2.5 max-w-prose text-[15px] leading-[1.65] text-stone-700">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="mt-16 border-t border-stone-300/80 bg-[#f3f1ec]">
        <div className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-4 px-4 py-8 text-xs text-stone-600 sm:flex-row sm:items-center sm:px-8">
          <p>{content.footer.note}</p>
          <a
            href="#top"
            className="inline-flex min-h-[36px] items-center gap-1.5 font-semibold text-[#171b1c] transition-colors hover:text-[#1f5d63] whitespace-nowrap shrink-0"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{content.footer.backToTop}</span>
          </a>
        </div>
      </footer>

      <InfographicModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        content={content.infographic}
      />
    </div>
  );
}

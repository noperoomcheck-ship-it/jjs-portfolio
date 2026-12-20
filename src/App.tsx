import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import rawPortfolio from './data/portfolio.json';
import rawTokens from './data/theme_tokens.json';
import type {
  ArchiveViewMode,
  DetailViewMode,
  HeroCopy,
  PortfolioData,
  ThemeId,
  ThemeTokens,
} from './types/portfolio';
import { applyThemeTokens, resolveInitialTheme } from './utils/theme';
import { useInertialScroll } from './hooks/useInertialScroll';
import { ReticleCursor } from './components/ReticleCursor';
import { StudioHeader } from './components/StudioHeader';
import { HeroApertureSequence } from './components/HeroApertureSequence';
import { SelectedWorksGallery } from './components/SelectedWorksGallery';
import { ClosingStatementFooter } from './components/ClosingStatementFooter';
import { AboutSplitDrawer } from './components/AboutSplitDrawer';
import { DetailDrawer } from './components/DetailDrawer';
import { MediaLightbox, type LightboxPayload } from './components/MediaLightbox';
import { PrintSummaryA4 } from './components/PrintSummaryA4';
import { InlineEditorBar } from './components/InlineEditorBar';
import {
  clearPortfolioDraft,
  downloadPortfolioJson,
  downloadStandaloneEditedHtml,
  resolveInitialPortfolio,
  savePortfolioDraft,
} from './utils/editorStorage';

const bundledPortfolio = rawPortfolio as PortfolioData;
const themeTokens = rawTokens as ThemeTokens;

const DEFAULT_HERO_COPY: HeroCopy = {
  eyebrow: '',
  displayTitle: 'CINEMATIC DESIGNER,',
  archiveBadge: 'ARCHIVE / 04',
  creditLabel: 'Jinseok Jeong',
  creditRole: '',
  elementsEyebrow: '',
  elementsHeading: '',
  paletteEyebrow: '',
  paletteHeading: '',
  statementHeading: '감정을 공간으로 표현하는 디자이너, 정진석입니다.',
  statementBody: '',
  insideLookEyebrow: '',
  insideLookHeading: '',
  indexEyebrow: '',
  indexHeading: '',
  disciplineTags: [],
};

function getParam(key: string): string {
  const hashQuery = (window.location.hash || '').split('?')[1] || '';
  const searchParams = new URLSearchParams(window.location.search);
  const hashParams = new URLSearchParams(hashQuery);
  return (searchParams.get(key) ?? hashParams.get(key) ?? '').trim();
}

function parseSlugFromHash(): string | null {
  const hashPath = (window.location.hash || '').split('?')[0];
  const match = hashPath.match(/^#\/projects\/([a-z0-9-]+)$/i);
  return match ? match[1] : null;
}

function parseDetailModeFromHash(): DetailViewMode {
  return getParam('detail').toLowerCase() === 'fullscreen' ? 'fullscreen' : 'drawer';
}

function parseFlagFromHash(key: string): boolean {
  const v = getParam(key).toLowerCase();
  return v === '1' || v === 'open' || v === 'true';
}

export function App() {
  const [portfolio, setPortfolio] = useState<PortfolioData>(() =>
    resolveInitialPortfolio(bundledPortfolio)
  );
  const [isEditing, setIsEditing] = useState<boolean>(() =>
    parseFlagFromHash('edit')
  );
  const [hasDraft, setHasDraft] = useState<boolean>(
    () => typeof window !== 'undefined' && Boolean(window.localStorage.getItem('jjs_portfolio_draft_v1'))
  );
  const [activeTheme] = useState<ThemeId>(() =>
    resolveInitialTheme(themeTokens.defaultTheme)
  );
  const [detailMode, setDetailMode] = useState<DetailViewMode>(() =>
    parseDetailModeFromHash()
  );
  const [activeSlug, setActiveSlug] = useState<string | null>(() =>
    parseSlugFromHash()
  );
  const [isAboutOpen, setIsAboutOpen] = useState<boolean>(() =>
    parseFlagFromHash('about')
  );
  const [lightboxItem, setLightboxItem] = useState<LightboxPayload | null>(null);
  const [toastMsg, setToastMsg] = useState<string>('');
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [overDarkPortal, setOverDarkPortal] = useState<boolean>(false);

  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const isScrollLocked =
    Boolean(activeSlug) || Boolean(lightboxItem) || isAboutOpen;
  const { scrollToTopOrElement } = useInertialScroll(isScrollLocked);

  useEffect(() => {
    const initialSection = getParam('section');
    if (initialSection) {
      window.setTimeout(() => {
        scrollToTopOrElement(initialSection, true);
      }, 60);
    }
  }, [scrollToTopOrElement]);

  useEffect(() => {
    applyThemeTokens(themeTokens, activeTheme);
  }, [activeTheme]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || window.pageYOffset || 0;
      setIsScrolled(y > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setActiveSlug(parseSlugFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const publishedProjects = useMemo(
    () =>
      portfolio.projects
        .filter((p) => p.isPublished !== false)
        .slice()
        .sort((a, b) => a.order - b.order),
    [portfolio]
  );

  const orderedCategories = useMemo(
    () =>
      portfolio.siteConfig.projectCategories
        .slice()
        .sort((a, b) => a.order - b.order),
    [portfolio]
  );

  const updatePortfolio = useCallback(
    (updater: (prev: PortfolioData) => PortfolioData) => {
      setPortfolio((prev) => {
        const next = updater(prev);
        savePortfolioDraft(next);
        setHasDraft(true);
        return next;
      });
    },
    []
  );

  const resetPortfolioDraft = useCallback(() => {
    clearPortfolioDraft();
    setPortfolio(bundledPortfolio);
    setHasDraft(false);
    setToastMsg('초기 원본 데이터로 되돌렸습니다.');
  }, []);

  const activeProject = useMemo(
    () =>
      activeSlug
        ? publishedProjects.find((p) => p.slug === activeSlug) ?? null
        : null,
    [activeSlug, publishedProjects]
  );

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMsg(''), 2200);
  }, []);

  const transitionToSlug = (slug: string) => {
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };
    if (typeof doc.startViewTransition === 'function') {
      doc.startViewTransition(() => setActiveSlug(slug));
    } else {
      setActiveSlug(slug);
    }
  };

  const handleOpenDrawer = (slug: string, triggerEl: HTMLElement | null) => {
    setIsAboutOpen(false);
    if (triggerEl) lastTriggerRef.current = triggerEl;
    window.location.hash = `#/projects/${slug}`;
    transitionToSlug(slug);
  };

  const handleSelectProjectInDrawer = (slug: string) => {
    window.location.hash = `#/projects/${slug}`;
    transitionToSlug(slug);
  };

  const handleCloseDrawer = () => {
    setLightboxItem(null);
    setActiveSlug(null);
    window.location.hash = '#/';
    window.setTimeout(() => {
      lastTriggerRef.current?.focus();
    }, 20);
  };

  const handleCopyEmail = () => {
    const email = portfolio.owner.contactAndLinks.email;
    if (!email) return;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(email).then(() => {
        showToast(`Copied: ${email}`);
      });
    } else {
      showToast(email);
    }
  };

  const { owner } = portfolio;
  const heroCopy = portfolio.heroCopy ?? DEFAULT_HERO_COPY;
  const links = owner.contactAndLinks;
  const closingStatement =
    owner.tagline ||
    heroCopy.statementHeading ||
    '감정을 공간으로 표현하는 디자이너, 정진석입니다.';

  // Keep view type export referenced safely without cluttering UI
  const _unusedDefaultView: ArchiveViewMode = 'fullbleed';
  void _unusedDefaultView;

  return (
    <>
      <ReticleCursor />

      <div className="screen-only jt-shell">
        <a className="sr-only" href="#main-content">
          본문 바로가기
        </a>

        {/* Minimal Fixed Header (3D Flip Cube + 3 Clean Text Links) */}
        <StudioHeader
          brandLabel={owner.avatar.fallbackInitials}
          isScrolled={isScrolled}
          overDarkImage={overDarkPortal}
          onScrollTop={() => {
            if (activeSlug) handleCloseDrawer();
            scrollToTopOrElement();
          }}
          onJumpWorks={() => scrollToTopOrElement('works')}
          onOpenAbout={() => setIsAboutOpen(true)}
          onJumpContact={() => scrollToTopOrElement('contact')}
        />

        <main id="main-content">
          {/* STAGE 1: 100vh Pure White Opening -> Center Aperture Portal to 0416 Memorial */}
          <HeroApertureSequence
            creditLabel={heroCopy.creditLabel}
            spotlight={heroCopy.featuredSpotlight}
            memorialSlug="memorial-hall-gacheon"
            isCatAway={false}
            onOpenAbout={() => setIsAboutOpen(true)}
            onJumpWorks={() => scrollToTopOrElement('works')}
            onOpenMemorial={handleOpenDrawer}
            onHeaderContrastChange={setOverDarkPortal}
          />

          {/* STAGE 2: Typographic Index + Curtain Preview (No Mosaics) */}
          <SelectedWorksGallery
            projects={publishedProjects}
            onOpen={handleOpenDrawer}
            onOpenAbout={() => setIsAboutOpen(true)}
          />

          {/* STAGE 3: Calm Statement + Minimal Contact */}
          <ClosingStatementFooter
            statement={closingStatement}
            brandLabel={owner.avatar.fallbackInitials}
            designerName={owner.name}
            email={owner.privacy.showEmail ? links.email : undefined}
            instagramUrl={links.instagram || undefined}
            isEditing={isEditing}
            onToggleEdit={() => setIsEditing((v) => !v)}
            onCopyEmail={handleCopyEmail}
            onOpenAbout={() => setIsAboutOpen(true)}
            onScrollTop={() => scrollToTopOrElement()}
          />
        </main>

        <DetailDrawer
          project={activeProject}
          allProjects={publishedProjects}
          categories={orderedCategories}
          lightboxOpen={Boolean(lightboxItem)}
          detailMode={detailMode}
          onChangeDetailMode={setDetailMode}
          onSelectProject={handleSelectProjectInDrawer}
          onClose={handleCloseDrawer}
          onOpenLightbox={setLightboxItem}
        />

        <AboutSplitDrawer
          isOpen={isAboutOpen}
          portfolio={portfolio}
          onClose={() => setIsAboutOpen(false)}
          onCopyEmail={handleCopyEmail}
          onJumpWorks={() => {
            setIsAboutOpen(false);
            scrollToTopOrElement('works');
          }}
        />

        <MediaLightbox
          item={lightboxItem}
          onClose={() => setLightboxItem(null)}
        />

        {isEditing && (
          <InlineEditorBar
            portfolio={portfolio}
            defaultHeroCopy={DEFAULT_HERO_COPY}
            hasUnsavedDraft={hasDraft}
            onUpdate={updatePortfolio}
            onExportJson={() => {
              downloadPortfolioJson(portfolio);
              showToast('portfolio.json 파일로 내보냈습니다.');
            }}
            onExportHtml={() => {
              downloadStandaloneEditedHtml(portfolio);
              showToast('수정본 단일 HTML(portfolio_updated.html)을 저장했습니다.');
            }}
            onReset={resetPortfolioDraft}
            onCloseEditor={() => setIsEditing(false)}
            onJumpSection={(secId) => scrollToTopOrElement(secId)}
            onOpenProject={(slug) => handleOpenDrawer(slug, null)}
          />
        )}

        {toastMsg && (
          <div className="toast" role="status" aria-live="polite">
            {toastMsg}
          </div>
        )}
      </div>

      <PrintSummaryA4 portfolio={portfolio} />
    </>
  );
}

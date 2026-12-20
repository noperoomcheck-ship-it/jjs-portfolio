export type CategoryId = string;
export type ThemeId =
  | 'awwwards_light_editorial'
  | 'paper_terracotta'
  | 'pure_monochrome'
  | 'dark_atelier';
export type ArchiveViewMode = 'canvas' | 'ring' | 'fullbleed' | 'chamfer' | 'ledger';
export type DetailViewMode = 'drawer' | 'fullscreen';

export interface FeaturedSpotlightCopy {
  kicker: string;
  title: string;
  meta: string;
  description: string;
  imageUrl?: string;
  primaryCta: string;
  secondaryCta: string;
}

export interface HeroCopy {
  eyebrow: string;
  displayTitle: string;
  archiveBadge: string;
  creditLabel: string;
  creditRole: string;
  featuredSpotlight?: FeaturedSpotlightCopy;
  elementsEyebrow: string;
  elementsHeading: string;
  paletteEyebrow: string;
  paletteHeading: string;
  statementHeading: string;
  statementBody: string;
  insideLookEyebrow: string;
  insideLookHeading: string;
  indexEyebrow: string;
  indexHeading: string;
  disciplineTags: string[];
}

export interface SpatialFocusMetric {
  id: string;
  label: string;
  weightLabel: string;
  scoreValue: string;
  fillPercent: number;
}

export interface SwatchCardDef {
  label: string;
  hex: string;
  inkHex: string;
}

export interface ProjectCategory {
  id: CategoryId;
  label: string;
  shortLabel?: string;
  description?: string;
  isSpare?: boolean;
  order: number;
}

export interface SiteConfig {
  heroLayout:
    | 'awwwards_showcase_stage'
    | 'griflan_spatial_stage'
    | 'monograph_editorial'
    | 'render_showcase_minimal'
    | 'specimen_split'
    | 'minimal_typo';
  navigationMode?:
    | 'awwwards_topbar_and_float'
    | 'minimal_top_and_lpas_overlay'
    | 'fullscreen_overlay';
  detailViewMode: 'slide_drawer' | 'dedicated_page' | 'hybrid' | 'compare_toggle';
  aboutMode?: 'left_split_drawer' | 'section_below';
  archiveDisplay: {
    allowDynamicCategories: boolean;
    minRecommendedWorks: number;
    showForthcomingSlots: boolean;
    useMonoSpecMetadata: boolean;
    useBorderlessPlates?: boolean;
    enableFloatingBottomPill?: boolean;
    primaryCompareViews?: Array<'grid' | 'orbit'>;
    showInlineSuperscriptFilter?: boolean;
    enableArchiveCompareSwitcher?: boolean;
    defaultArchiveView?: ArchiveViewMode | 'grid';
  };
  themeCustomization: {
    baseMood: string;
    activePreset?: ThemeId;
    availablePresets?: ThemeId[];
    typographyMood?: string;
    swatchCards?: SwatchCardDef[];
    enableThemeSwitcher?: boolean;
    referencePending: boolean;
    referenceSources?: Array<{ type: string; value: string; note?: string }>;
    tokenOverrides?: Record<string, unknown>;
  };
  projectCategories: ProjectCategory[];
  features: {
    enableCategoryFilter: boolean;
    enableSearchFilter?: boolean;
    enableLightboxZoom: boolean;
    enableCadPanZoom?: boolean;
    enableDetailCompareSwitcher?: boolean;
    enableBeforeAfterSlider: boolean;
    enablePdfPrint: boolean;
    showOngoingStamp: boolean;
    enableDatumRuler?: boolean;
    enableGridIndexToggle?: boolean;
    enablePlateCrosshair?: boolean;
  };
}

export interface OwnerProfile {
  name: string;
  englishName?: string;
  brandName?: string;
  headlineRole: string;
  tagline: string;
  aboutShort: string;
  aboutFull?: string;
  personalityKeywords?: string[];
  avatar: {
    type: 'monogram' | 'photo' | 'illustration';
    url?: string;
    fallbackInitials: string;
    monogramCaption?: string;
  };
  contactAndLinks: {
    email?: string;
    location?: string;
    instagram?: string;
    behance?: string;
    notion?: string;
    github?: string;
    linkedin?: string;
    blog?: string;
    resumePdfPath?: string;
    customLinks?: Array<{ label: string; url: string }>;
  };
  privacy: {
    showEmail: boolean;
    showResumeDownload: boolean;
  };
}

export interface ResumeData {
  education: Array<{
    school: string;
    major: string;
    period: string;
    status?: string;
    note?: string;
  }>;
  experiences: Array<{
    title: string;
    organization: string;
    period: string;
    type?: string;
    description?: string;
  }>;
  awardsAndCertifications: Array<{
    title: string;
    issuer: string;
    date: string;
    note?: string;
  }>;
  skills: Array<{
    category: string;
    items: Array<{ name: string; level?: string }>;
  }>;
}

export interface CuratedItem {
  id: string;
  name: string;
  category: string;
  targetSpace?: string;
  dimensions?: string;
  priceOrBudget?: string;
  imageUrl?: string;
  productUrl?: string;
  rationale: string;
}

export interface ProcessStep {
  stepOrder: number;
  phaseTitle: string;
  stage: 'stage1' | 'stage2' | 'forthcoming';
  status: 'ready' | 'in_progress' | 'planned';
  description: string;
  media?: Array<{ type: string; url: string; caption?: string }>;
}

export interface GalleryItem {
  id: string;
  mediaType: 'image' | 'before_after' | 'sketch_comparison' | 'video_clip';
  stage: 'stage1' | 'stage2';
  title: string;
  caption?: string;
  url?: string;
  beforeUrl?: string;
  afterUrl?: string;
  aspectRatio?: string;
  requiresLightPaperMat?: boolean;
}

export interface SketchDiagramRef {
  id: string;
  title: string;
  svgPath?: string;
  pngPath?: string;
  caption?: string;
  requiresLightPaperMat?: boolean;
}

export interface ProjectItem {
  id: string;
  indexNumber: string;
  slug: string;
  order: number;
  isFeatured: boolean;
  isPublished: boolean;
  slotState: 'published' | 'in_progress' | 'coming_folder' | 'forthcoming';
  isPlaceholderSlot: boolean;
  dataStage:
    | 'stage1_in_progress'
    | 'stage2_expanding'
    | 'coming_ready_for_folder'
    | 'forthcoming'
    | 'completed';
  monoSpecLine: string;
  elementTag?: string;
  cardCategoryLabel?: string;
  scaleNote?: string;
  sourceOrigin?: string;
  intakeSlot?: {
    folderExpected?: string;
    figmaUrl?: string;
    googleSheetsUrl?: string;
    notes?: string;
  };
  title: string;
  subtitle?: string;
  oneLiner: string;
  categoryId: CategoryId;
  tags?: string[];
  period: { startDate: string; endDate: string };
  clientOrContext?: string;
  collaboration: {
    projectType: 'individual' | 'team' | 'placeholder';
    hideRoleDivision: boolean;
    teamSize?: number | null;
    myRole: string;
    myResponsibilities: string[];
    crossTrackSyncNote?: string;
  };
  coverMedia: {
    thumbnailUrl: string;
    alt: string;
    aspectRatio?: string;
    fallbackKeyword?: string;
    requiresLightPaperMat?: boolean;
  };
  overview: {
    background: string;
    challenge: string;
    concept: string;
    targetOrSiteInfo?: string;
    toolsUsed: string[];
  };
  curatedItems: CuratedItem[];
  outcomes?: {
    summary?: string;
    metrics?: Array<{ label: string; value: string; unit?: string }>;
    recognition?: string;
  };
  processSteps: ProcessStep[];
  gallery: GalleryItem[];
  embeddedDeliverables: {
    sketchDiagrams?: SketchDiagramRef[];
    video?: {
      status?: string;
      title?: string;
      filePath?: string;
      embedUrl?: string;
      posterUrl?: string;
      captionsPath?: string;
      statusNote?: string;
    };
    presentation?: {
      status?: string;
      title?: string;
      pdfPath?: string;
      pptxPath?: string;
      viewerUrl?: string;
      previewImageUrls?: string[];
      statusNote?: string;
    };
    documents?: Array<{ label: string; docType: string; pathOrUrl: string }>;
  };
  caseStudies: Array<{
    id: string;
    title: string;
    problem: string;
    solution: string;
    result: string;
    evidenceUrl?: string;
  }>;
  retrospective: {
    takeaways?: string;
    improvements?: string;
  };
  links?: {
    liveUrl?: string;
    repositoryUrl?: string;
    externalShowcaseUrl?: string;
  };
  prepStatus: Record<string, string>;
}

export interface PortfolioData {
  schemaVersion: string;
  meta: {
    portfolioId: string;
    lastUpdated: string;
    language: string;
    brandingMode: string;
    siteUrl?: string;
  };
  heroCopy?: HeroCopy;
  spatialFocusMetrics?: SpatialFocusMetric[];
  siteConfig: SiteConfig;
  owner: OwnerProfile;
  resume: ResumeData;
  projects: ProjectItem[];
}

export interface ThemePresetDefinition {
  shortLabel: string;
  label: string;
  color: Record<string, string>;
}

export interface ThemeTokens {
  schemaVersion: string;
  defaultTheme: ThemeId;
  themes: Record<ThemeId, ThemePresetDefinition>;
  typography: Record<string, string>;
  layout: Record<string, string | number>;
  referenceOverride?: {
    enabled: boolean;
    referenceUrls?: string[];
    overrides?: {
      color?: Record<string, string>;
      typography?: Record<string, string>;
      layout?: Record<string, string | number>;
    };
  };
}

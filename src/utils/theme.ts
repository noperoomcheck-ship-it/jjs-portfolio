import type { ThemeId, ThemeTokens } from '../types/portfolio';

export function resolveInitialTheme(defaultTheme: ThemeId): ThemeId {
  const hashParts = (window.location.hash || '').split('?');
  const hashQuery = hashParts.length > 1 ? hashParts[1] : '';
  const searchParams = new URLSearchParams(window.location.search);
  const hashParams = new URLSearchParams(hashQuery);
  const queryTheme = (
    searchParams.get('theme') ??
    hashParams.get('theme') ??
    ''
  ).toLowerCase();

  if (queryTheme === 'awwwards' || queryTheme === 'light' || queryTheme === 'showcase') {
    return 'awwwards_light_editorial';
  }
  if (queryTheme === 'paper' || queryTheme === 'paper_terracotta') {
    return 'paper_terracotta';
  }
  if (queryTheme === 'mono' || queryTheme === 'pure_monochrome') {
    return 'pure_monochrome';
  }
  if (queryTheme === 'dark' || queryTheme === 'atelier' || queryTheme === 'dark_atelier') {
    return 'dark_atelier';
  }

  try {
    const saved = window.localStorage.getItem('pf_theme_preset_v4');
    if (
      saved === 'awwwards_light_editorial' ||
      saved === 'paper_terracotta' ||
      saved === 'pure_monochrome' ||
      saved === 'dark_atelier'
    ) {
      return saved;
    }
  } catch (_) {
    // Ignore storage access errors in restricted contexts.
  }

  return defaultTheme;
}

export function applyThemeTokens(tokens: ThemeTokens, themeId: ThemeId): void {
  const preset = tokens.themes[themeId] ?? tokens.themes[tokens.defaultTheme];
  const overrides = tokens.referenceOverride?.enabled
    ? tokens.referenceOverride.overrides ?? {}
    : {};
  const color = { ...preset.color, ...(overrides.color ?? {}) };
  const typo = { ...tokens.typography, ...(overrides.typography ?? {}) };
  const layout = { ...tokens.layout, ...(overrides.layout ?? {}) };

  document.documentElement.setAttribute('data-pf-theme', themeId);

  const varMap: Record<string, string | number | undefined> = {
    '--pf-bg-canvas': color.bgCanvas,
    '--pf-bg-surface': color.bgSurface,
    '--pf-bg-elevated': color.bgElevated,
    '--pf-bg-inverse': color.bgInverse,
    '--pf-text-primary': color.textPrimary,
    '--pf-text-secondary': color.textSecondary,
    '--pf-text-muted': color.textMuted,
    '--pf-text-inverse': color.textInverse,
    '--pf-accent-primary': color.accentPrimary,
    '--pf-accent-primary-hover': color.accentPrimaryHover,
    '--pf-accent-primary-soft': color.accentPrimarySoft,
    '--pf-accent-secondary': color.accentSecondary,
    '--pf-accent-secondary-soft': color.accentSecondarySoft,
    '--pf-border-subtle': color.borderSubtle,
    '--pf-border-strong': color.borderStrong,
    '--pf-status-before': color.semanticBefore,
    '--pf-status-after': color.semanticAfter,
    '--pf-status-stage1': color.semanticStage1,
    '--pf-status-progress': color.semanticStage1,
    '--pf-status-coming': color.semanticStage2,
    '--pf-drawer-backdrop': color.drawerBackdrop,
    '--pf-font-display': typo.fontDisplay,
    '--pf-font-body': typo.fontBody,
    '--pf-font-mono': typo.fontMono,
    '--pf-container-max': layout.containerMaxWidth,
    '--pf-section-gap': layout.sectionGap,
    '--pf-grid-gap': layout.gridGap,
    '--pf-radius-plate': layout.radiusPlate,
    '--pf-radius-sm': layout.radiusSm,
    '--pf-radius-md': layout.radiusMd,
    '--pf-radius-lg': layout.radiusLg,
    '--pf-radius-pill': layout.radiusPill,
    '--pf-drawer-width': layout.drawerWidth,
  };

  const rootStyle = document.documentElement.style;
  Object.entries(varMap).forEach(([name, value]) => {
    if (value !== undefined && value !== null) {
      rootStyle.setProperty(name, String(value));
    }
  });
}

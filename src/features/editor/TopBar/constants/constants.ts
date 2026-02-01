import { ACCENTS, DENSITIES, TEMPLATES, THEMES } from '@entities/preferences/model';

export const BRAND_TITLE = 'CV Atelier';
export const BRAND_SUBTITLE = 'Resume editor';

export const TOP_BAR_APP_BAR_SX = {
  backgroundColor: 'var(--s-bg-panel)',
  color: 'var(--s-text-primary)',
  borderBottom: 'var(--cv-rule)',
  top: 0,
  zIndex: 1200,
  backdropFilter: 'blur(6px)',
};

export const TOP_BAR_TOOLBAR_SX = {
  minHeight: '7rem !important',
  px: 'var(--s-space-page-padding)',
  py: 'var(--p-spacing-5)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 'var(--s-space-block-gap)',
  flexWrap: 'nowrap',
};

export const TOKENS_ROUTE = '/tokens';
export const EDITOR_ROUTE = '/';

export const TOKENS_LINK_LABEL = 'Token Inspector';
export const EDITOR_LINK_LABEL = 'Back to Editor';

export const TEMPLATE_CONTROL = {
  label: 'Template',
  options: TEMPLATES,
} as const;

export const THEME_CONTROL = {
  label: 'Theme',
  options: THEMES,
} as const;

export const DENSITY_CONTROL = {
  label: 'Density',
  options: DENSITIES,
} as const;

export const ACCENT_CONTROL = {
  label: 'Accent',
  options: ACCENTS,
} as const;

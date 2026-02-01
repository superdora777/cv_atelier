export const THEMES = ['light', 'dark', 'paper'] as const;
export const TEMPLATES = ['classic', 'editorial', 'tech', 'modern', 'minimal'] as const;
export const DENSITIES = ['compact', 'cozy', 'spacious'] as const;
export const ACCENTS = ['blue', 'emerald', 'rose', 'amber'] as const;

export type ThemeName = (typeof THEMES)[number];
export type TemplateName = (typeof TEMPLATES)[number];
export type DensityName = (typeof DENSITIES)[number];
export type AccentName = (typeof ACCENTS)[number];

export type UiPreferencesState = {
  theme: ThemeName;
  template: TemplateName;
  density: DensityName;
  accent: AccentName;
};

export type UiPreferencesAction =
  | { type: 'set-theme'; payload: ThemeName }
  | { type: 'set-template'; payload: TemplateName }
  | { type: 'set-density'; payload: DensityName }
  | { type: 'set-accent'; payload: AccentName }
  | { type: 'hydrate'; payload: UiPreferencesState };

export const defaultUiPreferences: UiPreferencesState = {
  theme: 'light',
  template: 'classic',
  density: 'cozy',
  accent: 'blue',
};

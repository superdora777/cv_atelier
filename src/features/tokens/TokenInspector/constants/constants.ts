export const TOKEN_INSPECTOR_TITLE = 'Token Inspector';
export const TOKEN_INSPECTOR_SUBTITLE = 'Search and copy token names from the generated registry.';
export const TOKEN_SEARCH_LABEL = 'Search tokens';

export const TABLE_HEADERS = ['Group', 'Name', 'Value', 'Action'] as const;

export const TOKEN_INSPECTOR_SECTION_SX = {
  display: 'grid',
  gap: 'var(--s-space-block-gap)',
  p: 'var(--s-space-section-gap) var(--s-space-page-padding)',
  background: 'var(--s-bg-app)',
  alignContent: 'start',
};

export const TOKEN_INSPECTOR_HEADER_TITLE_SX = {
  margin: 0,
  fontFamily: 'var(--s-font-heading)',
  fontSize: 'var(--p-typography-font-size-700)',
};

export const TOKEN_INSPECTOR_HEADER_SUBTITLE_SX = {
  margin: 0,
  color: 'var(--s-text-secondary)',
};

export const TOKEN_SEARCH_BAR_SX = {
  position: 'sticky',
  top: 'calc(var(--p-spacing-2))',
  zIndex: 2,
  backgroundColor: 'var(--s-bg-app)',
  py: 'var(--p-spacing-1)',
};

export const TOKEN_MATCH_COUNT_SX = {
  width: 'fit-content',
  backgroundColor: 'var(--s-bg-panel)',
  border: '1px solid var(--s-border-subtle)',
  color: 'var(--s-text-secondary)',
  borderRadius: 'var(--s-control-radius)',
};

export const TOKEN_TABLE_HEADER_CELL_SX = {
  fontSize: 'var(--s-font-size-small)',
  letterSpacing: 'var(--s-font-tracking-label)',
  textTransform: 'uppercase',
  color: 'var(--s-text-secondary)',
};

export const TOKEN_TABLE_COPY_BUTTON_SX = {
  minHeight: 'var(--s-control-height)',
  borderColor: 'var(--s-border-subtle)',
  color: 'var(--s-accent-link)',
  borderRadius: 'var(--s-control-radius)',
};

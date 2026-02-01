export const FORM_FIELD_LABEL_SX = {
  color: 'var(--s-text-secondary)',
  fontSize: 'var(--s-font-size-small)',
};

export const FORM_FIELD_INPUT_BASE_SX = {
  borderRadius: 'var(--s-control-radius)',
  color: 'var(--s-text-primary)',
};

export const FORM_FIELD_PAGE_BG_SX = {
  ...FORM_FIELD_INPUT_BASE_SX,
  backgroundColor: 'var(--s-bg-page)',
};

export const FORM_FIELD_PANEL_BG_SX = {
  ...FORM_FIELD_INPUT_BASE_SX,
  backgroundColor: 'var(--s-bg-panel)',
};

export const TEXT_INPUT_FIELD_SX = {
  '& .MuiInputLabel-root': FORM_FIELD_LABEL_SX,
  '& .MuiOutlinedInput-root': {
    minHeight: 'var(--s-control-height)',
    ...FORM_FIELD_PAGE_BG_SX,
  },
};

export const TEXT_AREA_FIELD_SX = {
  '& .MuiInputLabel-root': FORM_FIELD_LABEL_SX,
  '& .MuiOutlinedInput-root': FORM_FIELD_PAGE_BG_SX,
};

export const SELECT_FIELD_SX = {
  width: '10rem',
  flex: '0 0 auto',
  '& .MuiInputLabel-root': FORM_FIELD_LABEL_SX,
  '& .MuiOutlinedInput-root': {
    minHeight: 'var(--s-control-height)',
    ...FORM_FIELD_PANEL_BG_SX,
  },
};

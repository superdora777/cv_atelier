export const EDITOR_PAGE_LAYOUT_SX = {
  display: 'grid',
  gridTemplateColumns: 'minmax(20rem, 26rem) minmax(0, 1fr)',
  minHeight: 0,
  overflow: 'hidden',
  '@media (max-width: 74rem)': {
    gridTemplateColumns: '1fr',
    gridTemplateRows: 'auto 1fr',
  },
};

import type { RefObject } from 'react';
import { Box } from '@mui/material';

import { EditorSidebar, A4Preview } from '@widgets';

import { EDITOR_PAGE_LAYOUT_SX } from './constants/constants';

export interface EditorPageProps {
  pageRef: RefObject<HTMLDivElement | null>;
}

export const EditorPage = ({ pageRef }: EditorPageProps) => {
  return (
    <Box component="main" sx={EDITOR_PAGE_LAYOUT_SX}>
      <EditorSidebar />
      <A4Preview pageRef={pageRef} />
    </Box>
  );
};

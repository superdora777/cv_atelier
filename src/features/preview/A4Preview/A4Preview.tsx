import type { RefObject } from 'react';
import { Box, Stack, Typography } from '@mui/material';

import { TemplateRenderer } from '@features/templates';
import { useResume } from '@entities/resume/model';

import {
  PREVIEW_HEADER_SX,
  PREVIEW_PAGE_SX,
  PREVIEW_SECTION_SX,
  PREVIEW_SUBTITLE_SX,
  PREVIEW_TITLE_SX,
} from './constants/constants';

export interface A4PreviewProps {
  pageRef: RefObject<HTMLDivElement | null>;
}

export const A4Preview = ({ pageRef }: A4PreviewProps) => {
  const { state } = useResume();

  return (
    <Box component="section" sx={PREVIEW_SECTION_SX}>
      <Stack spacing="var(--p-spacing-1)" sx={PREVIEW_HEADER_SX}>
        <Typography sx={PREVIEW_TITLE_SX}>
          Live Preview
        </Typography>
        <Typography sx={PREVIEW_SUBTITLE_SX}>
          A4 canvas with print margins. Export PDF uses this exact surface.
        </Typography>
      </Stack>
      <Box ref={pageRef} sx={PREVIEW_PAGE_SX}>
        <TemplateRenderer resume={state} />
      </Box>
    </Box>
  );
};

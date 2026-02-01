import type { PropsWithChildren } from 'react';
import { Paper, Stack, Typography } from '@mui/material';

import { EDITOR_SECTION_CARD_SX, EDITOR_SECTION_CARD_TITLE_SX } from './constants/constants';

export interface EditorSectionCardProps extends PropsWithChildren {
  title: string;
}

export const EditorSectionCard = ({ title, children }: EditorSectionCardProps) => {
  return (
    <Paper variant="outlined" sx={EDITOR_SECTION_CARD_SX}>
      <Stack spacing="var(--s-space-block-gap)">
        <Typography sx={EDITOR_SECTION_CARD_TITLE_SX}>
          {title}
        </Typography>
        {children}
      </Stack>
    </Paper>
  );
};

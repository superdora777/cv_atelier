import { Stack, Typography } from '@mui/material';

import {
  TOKEN_INSPECTOR_HEADER_SUBTITLE_SX,
  TOKEN_INSPECTOR_HEADER_TITLE_SX,
  TOKEN_INSPECTOR_SUBTITLE,
  TOKEN_INSPECTOR_TITLE,
} from '../../constants/constants';

export const TokenInspectorHeader = () => {
  return (
    <Stack spacing="var(--p-spacing-1)">
      <Typography component="h2" sx={TOKEN_INSPECTOR_HEADER_TITLE_SX}>
        {TOKEN_INSPECTOR_TITLE}
      </Typography>
      <Typography sx={TOKEN_INSPECTOR_HEADER_SUBTITLE_SX}>
        {TOKEN_INSPECTOR_SUBTITLE}
      </Typography>
    </Stack>
  );
};

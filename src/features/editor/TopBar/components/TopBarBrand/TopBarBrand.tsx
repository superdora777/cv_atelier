import { Stack, Typography } from '@mui/material';

import { BRAND_SUBTITLE, BRAND_TITLE } from '../../constants/constants';
import {
  TOP_BAR_BRAND_STACK_SX,
  TOP_BAR_BRAND_SUBTITLE_SX,
  TOP_BAR_BRAND_TITLE_SX,
} from './constants/constants';

export const TopBarBrand = () => {
  return (
    <Stack spacing="var(--p-spacing-1)" sx={TOP_BAR_BRAND_STACK_SX}>
      <Typography component="h1" sx={TOP_BAR_BRAND_TITLE_SX}>
        {BRAND_TITLE}
      </Typography>
      <Typography sx={TOP_BAR_BRAND_SUBTITLE_SX}>
        {BRAND_SUBTITLE}
      </Typography>
    </Stack>
  );
};

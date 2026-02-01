import type { PropsWithChildren } from 'react';
import { Box } from '@mui/material';

import { TOP_BAR_CONTROLS_AREA_SX } from './constants/constants';

export const TopBarControlsArea = ({ children }: PropsWithChildren) => {
  return <Box sx={TOP_BAR_CONTROLS_AREA_SX}>{children}</Box>;
};

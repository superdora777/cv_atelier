import { Button } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

import {
  EDITOR_LINK_LABEL,
  EDITOR_ROUTE,
  TOKENS_LINK_LABEL,
  TOKENS_ROUTE,
} from '../../constants/constants';
import { TOP_BAR_ROUTE_LINK_SX } from './constants/constants';

export interface TopBarRouteLinkProps {
  isTokensPage: boolean;
}

export const TopBarRouteLink = ({ isTokensPage }: TopBarRouteLinkProps) => {
  return (
    <Button
      component={RouterLink}
      to={isTokensPage ? EDITOR_ROUTE : TOKENS_ROUTE}
      variant="outlined"
      sx={TOP_BAR_ROUTE_LINK_SX}
    >
      {isTokensPage ? EDITOR_LINK_LABEL : TOKENS_LINK_LABEL}
    </Button>
  );
};

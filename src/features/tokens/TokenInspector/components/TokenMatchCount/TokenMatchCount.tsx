import { Chip } from '@mui/material';

import { TOKEN_MATCH_COUNT_SX } from '../../constants/constants';

export interface TokenMatchCountProps {
  count: number;
}

export const TokenMatchCount = ({ count }: TokenMatchCountProps) => {
  return (
    <Chip label={`${count} token matches`} sx={TOKEN_MATCH_COUNT_SX} />
  );
};

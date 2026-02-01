import { Box } from '@mui/material';

import { TextInputField } from '@shared/ui/form';

import { TOKEN_SEARCH_BAR_SX, TOKEN_SEARCH_LABEL } from '../../constants/constants';

export interface TokenSearchBarProps {
  query: string;
  onQueryChange: (value: string) => void;
}

export const TokenSearchBar = ({ query, onQueryChange }: TokenSearchBarProps) => {
  return (
    <Box sx={TOKEN_SEARCH_BAR_SX}>
      <TextInputField label={TOKEN_SEARCH_LABEL} value={query} onChange={onQueryChange} />
    </Box>
  );
};

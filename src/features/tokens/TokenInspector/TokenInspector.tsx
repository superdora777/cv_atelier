import { useMemo, useState } from 'react';
import { Box } from '@mui/material';

import { TOKEN_INSPECTOR_SECTION_SX } from './constants/constants';
import { TokenInspectorHeader } from './components/TokenInspectorHeader';
import { TokenMatchCount } from './components/TokenMatchCount';
import { TokenSearchBar } from './components/TokenSearchBar';
import { TokenTable } from './components/TokenTable';
import { filterTokens, flattenRegistry } from './utils/tokenRegistry';

const ALL_TOKENS = flattenRegistry();

export const TokenInspector = () => {
  const [query, setQuery] = useState('');

  const filteredTokens = useMemo(() => filterTokens(ALL_TOKENS, query), [query]);

  return (
    <Box component="section" sx={TOKEN_INSPECTOR_SECTION_SX}>
      <TokenInspectorHeader />
      <TokenSearchBar query={query} onQueryChange={setQuery} />
      <TokenMatchCount count={filteredTokens.length} />
      <TokenTable tokens={filteredTokens} />
    </Box>
  );
};

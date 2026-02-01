import { Suspense, lazy, useRef } from 'react';
import { Box, Typography } from '@mui/material';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { useReactToPrint } from 'react-to-print';

import { TopBar } from '@widgets';

import { APP_ROOT_SX, APP_ROUTE_FALLBACK_SX } from '@app/constants/constants';

const EditorPage = lazy(() =>
  import('@pages/editor').then((module) => ({ default: module.EditorPage })),
);
const TokensPage = lazy(() =>
  import('@pages/tokens').then((module) => ({ default: module.TokensPage })),
);

const App = () => {
  const pageRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();

  const isTokensPage = pathname === '/tokens';

  const handleExportPdf = useReactToPrint({
    contentRef: pageRef,
    documentTitle: 'cv-atelier-resume',
  });

  return (
    <Box sx={APP_ROOT_SX}>
      <TopBar onExportPdf={handleExportPdf} isTokensPage={isTokensPage} />
      <Suspense
        fallback={
          <Box component="section" sx={APP_ROUTE_FALLBACK_SX}>
            <Typography>Loading page...</Typography>
          </Box>
        }
      >
        <Routes>
          <Route path="/" element={<EditorPage pageRef={pageRef} />} />
          <Route path="/tokens" element={<TokensPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </Box>
  );
};

export default App;

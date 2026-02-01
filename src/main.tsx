import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';

import App from '@/App';
import { MuiProvider, PreferencesProvider, ResumeProvider } from '@app/providers';
import './styles/tokens.generated.css';
import './styles/print.css';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <MuiProvider>
        <PreferencesProvider>
          <ResumeProvider>
            <App />
          </ResumeProvider>
        </PreferencesProvider>
      </MuiProvider>
    </HashRouter>
  </StrictMode>,
);

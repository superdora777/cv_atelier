import { AppBar, Toolbar } from '@mui/material';

import { usePreferences } from '@entities/preferences/model';

import { TOP_BAR_APP_BAR_SX, TOP_BAR_TOOLBAR_SX } from './constants/constants';
import { ExportPdfButton } from './components/ExportPdfButton';
import { PreferenceControls } from './components/PreferenceControls';
import { TopBarBrand } from './components/TopBarBrand';
import { TopBarControlsArea } from './components/TopBarControlsArea';
import { TopBarRouteLink } from './components/TopBarRouteLink';
import type { TopBarProps } from './types';

export const TopBar = ({ onExportPdf, isTokensPage }: TopBarProps) => {
  const { state, dispatch } = usePreferences();

  return (
    <AppBar position="sticky" elevation={0} sx={TOP_BAR_APP_BAR_SX}>
      <Toolbar sx={TOP_BAR_TOOLBAR_SX}>
        <TopBarBrand />
        <TopBarControlsArea>
          <TopBarRouteLink isTokensPage={isTokensPage} />
          {!isTokensPage ? (
            <>
              <PreferenceControls preferences={state} dispatch={dispatch} />
              <ExportPdfButton onClick={onExportPdf} />
            </>
          ) : null}
        </TopBarControlsArea>
      </Toolbar>
    </AppBar>
  );
};

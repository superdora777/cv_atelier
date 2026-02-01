import type { Dispatch } from 'react';

import type { UiPreferencesAction, UiPreferencesState } from '@entities/preferences/model';

export interface TopBarProps {
  onExportPdf: () => void;
  isTokensPage: boolean;
}

export interface PreferenceControlsProps {
  preferences: UiPreferencesState;
  dispatch: Dispatch<UiPreferencesAction>;
}

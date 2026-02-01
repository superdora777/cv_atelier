import { createContext } from 'react';
import type { Dispatch } from 'react';

import type { UiPreferencesAction, UiPreferencesState } from './types';

export type PreferencesContextValue = {
  state: UiPreferencesState;
  dispatch: Dispatch<UiPreferencesAction>;
};

export const PreferencesContext = createContext<PreferencesContextValue | null>(null);

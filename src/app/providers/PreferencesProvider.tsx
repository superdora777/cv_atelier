import { type ReactNode, useEffect, useMemo, useReducer } from 'react';

import {
  defaultUiPreferences,
  PreferencesContext,
  type UiPreferencesState,
  uiPreferencesReducer,
} from '@entities/preferences/model';

const STORAGE_KEY = 'cvatelier.prefs.v1';

interface PreferencesProviderProps {
  children: ReactNode;
}

const readStoredPreferences = (): UiPreferencesState => {
  if (typeof window === 'undefined') {
    return defaultUiPreferences;
  }

  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return defaultUiPreferences;
  }

  try {
    const parsed = JSON.parse(raw) as Partial<UiPreferencesState>;
    return {
      theme: parsed.theme ?? defaultUiPreferences.theme,
      template: parsed.template ?? defaultUiPreferences.template,
      density: parsed.density ?? defaultUiPreferences.density,
      accent: parsed.accent ?? defaultUiPreferences.accent,
    };
  } catch {
    return defaultUiPreferences;
  }
};

export const PreferencesProvider = ({ children }: PreferencesProviderProps) => {
  const [state, dispatch] = useReducer(uiPreferencesReducer, undefined, readStoredPreferences);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = state.theme;
    root.dataset.template = state.template;
    root.dataset.density = state.density;
    root.dataset.accent = state.accent;
  }, [state]);

  const value = useMemo(() => ({ state, dispatch }), [state]);

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
};

import type { UiPreferencesAction, UiPreferencesState } from './types';

export const uiPreferencesReducer = (
  state: UiPreferencesState,
  action: UiPreferencesAction,
): UiPreferencesState => {
  switch (action.type) {
    case 'set-theme':
      return { ...state, theme: action.payload };
    case 'set-template':
      return { ...state, template: action.payload };
    case 'set-density':
      return { ...state, density: action.payload };
    case 'set-accent':
      return { ...state, accent: action.payload };
    case 'hydrate':
      return action.payload;
    default:
      return state;
  }
};

import type { ResumeBasics, ResumeDocument } from '../types';

export type ResumeAction =
  | { type: 'hydrate'; payload: ResumeDocument }
  | { type: 'replace'; payload: ResumeDocument }
  | {
      type: 'update-basics-field';
      payload: {
        key: keyof ResumeBasics;
        value: string | undefined;
      };
    }
  | { type: 'update-summary'; payload: string };

export const resumeReducer = (state: ResumeDocument, action: ResumeAction): ResumeDocument => {
  switch (action.type) {
    case 'hydrate':
      return action.payload;
    case 'replace':
      return action.payload;
    case 'update-basics-field':
      return {
        ...state,
        basics: {
          ...state.basics,
          [action.payload.key]: action.payload.value,
        },
        updatedAt: new Date().toISOString(),
      };
    case 'update-summary':
      return {
        ...state,
        summary: action.payload,
        updatedAt: new Date().toISOString(),
      };
    default:
      return state;
  }
};

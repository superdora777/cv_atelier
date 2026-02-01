import { createContext } from 'react';
import type { Dispatch } from 'react';

import type { ResumeDocument } from '../types';
import type { ResumeAction } from './reducer';

export type ResumeContextValue = {
  state: ResumeDocument;
  dispatch: Dispatch<ResumeAction>;
};

export const ResumeContext = createContext<ResumeContextValue | null>(null);

import { type ReactNode, useEffect, useMemo, useReducer } from 'react';

import { sampleResume, type ResumeDocument } from '@entities/resume';
import { ResumeContext, resumeReducer } from '@entities/resume/model';

const STORAGE_KEY = 'cvatelier.resume.v1';

interface ResumeProviderProps {
  children: ReactNode;
}

const readStoredResume = (): ResumeDocument => {
  if (typeof window === 'undefined') {
    return sampleResume;
  }

  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return sampleResume;
  }

  try {
    return JSON.parse(raw) as ResumeDocument;
  } catch {
    return sampleResume;
  }
};

export const ResumeProvider = ({ children }: ResumeProviderProps) => {
  const [state, dispatch] = useReducer(resumeReducer, undefined, readStoredResume);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const value = useMemo(() => ({ state, dispatch }), [state]);
  return <ResumeContext.Provider value={value}>{children}</ResumeContext.Provider>;
};

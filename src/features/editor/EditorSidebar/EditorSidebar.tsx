import { Paper } from '@mui/material';

import { useResume } from '@entities/resume/model';

import { BasicsSection } from './components/BasicsSection';
import { SummarySection } from './components/SummarySection';
import { EDITOR_SIDEBAR_SX } from './constants/constants';

export const EditorSidebar = () => {
  const { state, dispatch } = useResume();

  return (
    <Paper component="aside" square elevation={0} sx={EDITOR_SIDEBAR_SX}>
      <BasicsSection basics={state.basics} dispatch={dispatch} />
      <SummarySection summary={state.summary} dispatch={dispatch} />
    </Paper>
  );
};

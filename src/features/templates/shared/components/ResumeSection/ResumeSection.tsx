import { Box, Typography } from '@mui/material';

import type { ResumeSectionProps } from '../../types';

export const ResumeSection = ({ title, className, children }: ResumeSectionProps) => {
  return (
    <Box component="section" className={className}>
      <Typography component="h2">{title}</Typography>
      {children}
    </Box>
  );
};

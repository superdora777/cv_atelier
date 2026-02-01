import { Avatar, Box, Typography } from '@mui/material';

import type { ResumeHeaderProps } from '../../types';

export const ResumeHeader = ({
  basics,
  headerClassName,
  headerMainClassName,
  headerInfoClassName,
  photoClassName,
  nameClassName,
  titleClassName,
  children,
}: ResumeHeaderProps) => {
  return (
    <Box component="header" className={headerClassName}>
      <Box className={headerMainClassName}>
        {basics.photoUrl ? (
          <Avatar src={basics.photoUrl} alt={basics.name} className={photoClassName} />
        ) : null}
        <Box className={headerInfoClassName}>
          <Typography component="h1" className={nameClassName}>
            {basics.name}
          </Typography>
          <Typography className={titleClassName}>{basics.title}</Typography>
          {children}
        </Box>
      </Box>
    </Box>
  );
};

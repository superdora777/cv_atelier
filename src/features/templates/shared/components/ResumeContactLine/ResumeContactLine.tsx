import { Box } from '@mui/material';
import type { ReactNode } from 'react';

import type { ResumeContactLineProps } from '../../types';

const WEBSITE_KEY = 'website';

interface ContactItem {
  key: string;
  content: ReactNode;
}

export const ResumeContactLine = ({ basics, className, separator }: ResumeContactLineProps) => {
  const items: ContactItem[] = [
    { key: 'email', content: basics.email },
    { key: 'phone', content: basics.phone },
    { key: 'location', content: basics.location },
    ...(basics.website
      ? [{ key: WEBSITE_KEY, content: <a href={basics.website}>{basics.website}</a> }]
      : []),
  ];

  return (
    <Box className={className}>
      {items.map((item, index) => (
        <span key={item.key}>
          {separator && index > 0 ? ` ${separator} ` : null}
          {item.content}
        </span>
      ))}
    </Box>
  );
};

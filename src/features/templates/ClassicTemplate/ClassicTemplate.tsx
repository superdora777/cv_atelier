import { Box, Typography } from '@mui/material';

import type { ResumeTemplateProps } from '../types';
import { HighlightList, ResumeContactLine, ResumeHeader, ResumeSection } from '../shared';

import styles from './ClassicTemplate.module.css';

export const ClassicTemplate = ({ resume }: ResumeTemplateProps) => {
  return (
    <Box component="article" className={styles.cv}>
      <ResumeHeader
        basics={resume.basics}
        headerClassName={styles.header}
        headerMainClassName={styles.headerMain}
        headerInfoClassName={styles.headerInfo}
        photoClassName={styles.photo}
        nameClassName={styles.name}
      >
        <ResumeContactLine basics={resume.basics} className={styles.meta} />
      </ResumeHeader>

      <ResumeSection title="Summary" className={styles.section}>
        <Typography>{resume.summary}</Typography>
      </ResumeSection>

      <ResumeSection title="Experience" className={styles.section}>
        <Box className={styles.entries}>
          {resume.experience.map((entry) => (
            <Box key={entry.id} component="article" className={styles.entry}>
              <Box component="header">
                <Typography component="h3">{entry.role}</Typography>
                <Typography>
                  {entry.company}
                  {entry.location ? ` • ${entry.location}` : ''}
                </Typography>
              </Box>
              <HighlightList
                items={entry.highlights}
                listClassName={styles.list}
                itemClassName={styles.listItem}
              />
            </Box>
          ))}
        </Box>
      </ResumeSection>
    </Box>
  );
};

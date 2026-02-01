import { Box, Typography } from '@mui/material';

import type { ResumeTemplateProps } from '../types';
import { HighlightList, ResumeContactLine, ResumeHeader, ResumeSection } from '../shared';

import styles from './MinimalTemplate.module.css';

export const MinimalTemplate = ({ resume }: ResumeTemplateProps) => {
  return (
    <Box component="article" className={styles.cv}>
      <ResumeHeader
        basics={resume.basics}
        headerClassName={styles.header}
        headerMainClassName={styles.headerMain}
        headerInfoClassName={styles.headerInfo}
        photoClassName={styles.photo}
      >
        <ResumeContactLine basics={resume.basics} className={styles.meta} separator="•" />
      </ResumeHeader>

      <ResumeSection title="Summary" className={styles.section}>
        <Typography>{resume.summary}</Typography>
      </ResumeSection>

      <ResumeSection title="Experience" className={styles.section}>
        <Box className={styles.timeline}>
          {resume.experience.map((entry) => (
            <Box key={entry.id} component="article" className={styles.timelineItem}>
              <Typography component="h3">{entry.role}</Typography>
              <Typography>{entry.company}</Typography>
              <HighlightList
                items={entry.highlights}
                listClassName={styles.list}
                itemClassName={styles.listItem}
              />
            </Box>
          ))}
        </Box>
      </ResumeSection>

      <ResumeSection title="Education" className={styles.section}>
        {resume.education.map((item) => (
          <Box key={item.id} className={styles.educationItem}>
            <Typography component="h3">{item.degree}</Typography>
            <Typography>{item.institution}</Typography>
          </Box>
        ))}
      </ResumeSection>
    </Box>
  );
};

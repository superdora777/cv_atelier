import { Box, Typography } from '@mui/material';

import type { ResumeTemplateProps } from '../types';
import { HighlightList, ResumeContactLine, ResumeHeader, ResumeSection } from '../shared';

import styles from './TechTemplate.module.css';

export const TechTemplate = ({ resume }: ResumeTemplateProps) => {
  return (
    <Box component="article" className={styles.cv}>
      <ResumeHeader
        basics={resume.basics}
        headerClassName={styles.header}
        headerMainClassName={styles.headerMain}
        headerInfoClassName={styles.headerInfo}
        photoClassName={styles.photo}
      >
        <ResumeContactLine basics={resume.basics} className={styles.meta} separator="|" />
      </ResumeHeader>

      <ResumeSection title="Summary" className={styles.section}>
        <Typography>{resume.summary}</Typography>
      </ResumeSection>

      <ResumeSection title="Skills" className={styles.section}>
        <Typography>
          {resume.skills
            .flatMap((group) => [`${group.category}: ${group.skills.join(', ')}`])
            .join(' | ')}
        </Typography>
      </ResumeSection>

      <ResumeSection title="Experience" className={styles.section}>
        <Box className={styles.entries}>
          {resume.experience.map((entry) => (
            <Box key={entry.id} component="article" className={styles.entry}>
              <Box component="header">
                <Typography component="h3">
                  {entry.role} | {entry.company}
                </Typography>
                <Typography>
                  {entry.startDate ?? ''} - {entry.endDate ?? 'Present'}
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

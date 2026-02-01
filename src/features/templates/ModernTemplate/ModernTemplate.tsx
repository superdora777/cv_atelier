import { Box, Typography } from '@mui/material';

import type { ResumeTemplateProps } from '../types';
import { HighlightList, ResumeContactLine, ResumeHeader, ResumeSection } from '../shared';

import styles from './ModernTemplate.module.css';

export const ModernTemplate = ({ resume }: ResumeTemplateProps) => {
  return (
    <Box component="article" className={styles.cv}>
      <ResumeHeader
        basics={resume.basics}
        headerClassName={styles.header}
        headerMainClassName={styles.headerMain}
        headerInfoClassName={styles.headerInfo}
        photoClassName={styles.photo}
        titleClassName={styles.role}
      >
        <ResumeContactLine basics={resume.basics} className={styles.meta} />
      </ResumeHeader>

      <Box className={styles.grid}>
        <ResumeSection title="Summary" className={styles.section}>
          <Typography>{resume.summary}</Typography>
        </ResumeSection>

        <ResumeSection title="Experience" className={styles.section}>
          <Box className={styles.entries}>
            {resume.experience.map((entry) => (
              <Box key={entry.id} component="article" className={styles.entry}>
                <Box component="header" className={styles.entryHeader}>
                  <Typography component="h3">{entry.role}</Typography>
                  <Typography>{entry.company}</Typography>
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

        <ResumeSection title="Projects" className={styles.section}>
          <Box className={styles.entries}>
            {resume.projects.map((project) => (
              <Box key={project.id} component="article" className={styles.entry}>
                <Typography component="h3">{project.name}</Typography>
                <Typography>{project.summary}</Typography>
              </Box>
            ))}
          </Box>
        </ResumeSection>

        <ResumeSection title="Skills" className={styles.section}>
          <Typography>
            {resume.skills
              .map((group) => `${group.category}: ${group.skills.join(', ')}`)
              .join(' • ')}
          </Typography>
        </ResumeSection>
      </Box>
    </Box>
  );
};

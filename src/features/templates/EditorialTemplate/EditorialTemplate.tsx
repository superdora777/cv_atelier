import { Box, List, ListItem, Typography } from '@mui/material';

import type { ResumeTemplateProps } from '../types';
import { HighlightList, ResumeHeader, ResumeSection } from '../shared';

import styles from './EditorialTemplate.module.css';

export const EditorialTemplate = ({ resume }: ResumeTemplateProps) => {
  return (
    <Box component="article" className={styles.cv}>
      <ResumeHeader
        basics={resume.basics}
        headerClassName={styles.header}
        headerMainClassName={styles.headerMain}
        headerInfoClassName={styles.headerInfo}
        photoClassName={styles.photo}
      />

      <Box component="section" className={styles.main}>
        <Box component="section" className={styles.primary}>
          <ResumeSection title="Summary" className={styles.section}>
            <Typography>{resume.summary}</Typography>
          </ResumeSection>
          <ResumeSection title="Experience" className={styles.section}>
            <Box className={styles.entries}>
              {resume.experience.map((entry) => (
                <Box key={entry.id} component="article" className={styles.entry}>
                  <Box component="header">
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
                  <Box component="header">
                    <Typography component="h3">{project.name}</Typography>
                    <Typography>{project.stack.join(' • ')}</Typography>
                  </Box>
                  <Typography>{project.summary}</Typography>
                </Box>
              ))}
            </Box>
          </ResumeSection>
        </Box>

        <Box component="aside" className={styles.sidebar}>
          <ResumeSection title="Contact" className={styles.section}>
            <List className={styles.simpleList}>
              <ListItem className={styles.simpleListItem}>{resume.basics.email}</ListItem>
              <ListItem className={styles.simpleListItem}>{resume.basics.phone}</ListItem>
              <ListItem className={styles.simpleListItem}>{resume.basics.location}</ListItem>
              {resume.basics.website ? (
                <ListItem className={styles.simpleListItem}>
                  <a href={resume.basics.website}>{resume.basics.website}</a>
                </ListItem>
              ) : null}
            </List>
          </ResumeSection>
          <ResumeSection title="Skills" className={styles.section}>
            <List className={styles.simpleList}>
              {resume.skills.map((group) => (
                <ListItem key={group.id} className={styles.simpleListItem}>
                  <strong>{group.category}:</strong> {group.skills.join(', ')}
                </ListItem>
              ))}
            </List>
          </ResumeSection>
        </Box>
      </Box>
    </Box>
  );
};

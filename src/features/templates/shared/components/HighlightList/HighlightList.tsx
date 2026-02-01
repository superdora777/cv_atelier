import { List, ListItem } from '@mui/material';

import type { HighlightListProps } from '../../types';

export const HighlightList = ({ items, listClassName, itemClassName }: HighlightListProps) => {
  return (
    <List className={listClassName}>
      {items.map((item) => (
        <ListItem key={item.id} className={itemClassName}>
          {item.text}
        </ListItem>
      ))}
    </List>
  );
};

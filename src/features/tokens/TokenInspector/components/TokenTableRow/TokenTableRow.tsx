import { Button, TableCell, TableRow } from '@mui/material';

import { TOKEN_TABLE_COPY_BUTTON_SX } from '../../constants/constants';
import type { TokenRecord } from '../../types';

export interface TokenTableRowProps {
  token: TokenRecord;
}

export const TokenTableRow = ({ token }: TokenTableRowProps) => {
  return (
    <TableRow>
      <TableCell>{token.group}</TableCell>
      <TableCell>
        <code>{token.name}</code>
      </TableCell>
      <TableCell>
        <code>{token.value}</code>
      </TableCell>
      <TableCell>
        <Button
          type="button"
          onClick={() => navigator.clipboard.writeText(token.name)}
          variant="outlined"
          size="small"
          sx={TOKEN_TABLE_COPY_BUTTON_SX}
        >
          Copy
        </Button>
      </TableCell>
    </TableRow>
  );
};

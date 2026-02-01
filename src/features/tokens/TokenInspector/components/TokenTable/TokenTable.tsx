import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';

import { TABLE_HEADERS, TOKEN_TABLE_HEADER_CELL_SX } from '../../constants/constants';
import type { TokenRecord } from '../../types';
import { TokenTableRow } from '../TokenTableRow';

export interface TokenTableProps {
  tokens: TokenRecord[];
}

export const TokenTable = ({ tokens }: TokenTableProps) => {
  return (
    <TableContainer component={Paper} variant="outlined">
      <Table size="small">
        <TableHead>
          <TableRow>
            {TABLE_HEADERS.map((header) => (
              <TableCell key={header} sx={TOKEN_TABLE_HEADER_CELL_SX}>
                {header}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {tokens.map((token) => (
            <TokenTableRow key={`${token.group}-${token.name}`} token={token} />
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

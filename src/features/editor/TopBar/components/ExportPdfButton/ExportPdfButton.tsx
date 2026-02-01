import { Button } from '@mui/material';

import { EXPORT_PDF_BUTTON_SX } from './constants/constants';

export interface ExportPdfButtonProps {
  onClick: () => void;
}

export const ExportPdfButton = ({ onClick }: ExportPdfButtonProps) => {
  return (
    <Button onClick={onClick} variant="contained" sx={EXPORT_PDF_BUTTON_SX}>
      Export PDF
    </Button>
  );
};

import { TextField } from '@mui/material';

import { TEXT_AREA_FIELD_SX } from '../constants/constants';
import type { TextAreaFieldProps } from '../types';

export const TextAreaField = ({
  label,
  value,
  onChange,
  placeholder,
  wrapperClassName,
  labelClassName,
  controlClassName,
}: TextAreaFieldProps) => {
  return (
    <TextField
      className={wrapperClassName}
      label={label}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      fullWidth
      multiline
      minRows={6}
      slotProps={{
        inputLabel: {
          className: labelClassName,
        },
        input: {
          className: controlClassName,
        },
      }}
      sx={TEXT_AREA_FIELD_SX}
    />
  );
};

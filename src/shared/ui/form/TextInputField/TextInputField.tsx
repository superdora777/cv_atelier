import { TextField } from '@mui/material';

import { TEXT_INPUT_FIELD_SX } from '../constants/constants';
import type { TextInputFieldProps } from '../types';

export const TextInputField = ({
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
  wrapperClassName,
  labelClassName,
  controlClassName,
}: TextInputFieldProps) => {
  return (
    <TextField
      className={wrapperClassName}
      label={label}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      type={type}
      placeholder={placeholder}
      fullWidth
      size="small"
      slotProps={{
        inputLabel: {
          className: labelClassName,
        },
        input: {
          className: controlClassName,
        },
      }}
      sx={TEXT_INPUT_FIELD_SX}
    />
  );
};

import type { ChangeEvent } from 'react';
import { MenuItem, TextField } from '@mui/material';

import { SELECT_FIELD_SX } from '../constants/constants';
import type { SelectFieldProps } from '../types';

export const SelectField = <T extends string>({
  label,
  value,
  options,
  onChange,
  wrapperClassName,
  labelClassName,
  controlClassName,
}: SelectFieldProps<T>) => {
  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    onChange(event.target.value as T);
  };

  return (
    <TextField
      className={wrapperClassName}
      label={label}
      value={value}
      select
      onChange={handleChange}
      size="small"
      slotProps={{
        inputLabel: {
          className: labelClassName,
        },
        select: {
          className: controlClassName,
        },
      }}
      sx={SELECT_FIELD_SX}
    >
      {options.map((option) => (
        <MenuItem key={option} value={option}>
          {option}
        </MenuItem>
      ))}
    </TextField>
  );
};

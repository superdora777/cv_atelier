import { Stack } from '@mui/material';

import { SelectField } from '@shared/ui/form';
import type { AccentName, DensityName, TemplateName, ThemeName } from '@entities/preferences/model';

import {
  ACCENT_CONTROL,
  DENSITY_CONTROL,
  TEMPLATE_CONTROL,
  THEME_CONTROL,
} from '../../constants/constants';
import type { PreferenceControlsProps } from '../../types';

export const PreferenceControls = ({ preferences, dispatch }: PreferenceControlsProps) => {
  return (
    <Stack direction="row" spacing="var(--s-space-inline-gap)" useFlexGap flexWrap="nowrap">
      <SelectField
        label={TEMPLATE_CONTROL.label}
        value={preferences.template}
        options={TEMPLATE_CONTROL.options}
        onChange={(value: TemplateName) => dispatch({ type: 'set-template', payload: value })}
      />
      <SelectField
        label={THEME_CONTROL.label}
        value={preferences.theme}
        options={THEME_CONTROL.options}
        onChange={(value: ThemeName) => dispatch({ type: 'set-theme', payload: value })}
      />
      <SelectField
        label={DENSITY_CONTROL.label}
        value={preferences.density}
        options={DENSITY_CONTROL.options}
        onChange={(value: DensityName) => dispatch({ type: 'set-density', payload: value })}
      />
      <SelectField
        label={ACCENT_CONTROL.label}
        value={preferences.accent}
        options={ACCENT_CONTROL.options}
        onChange={(value: AccentName) => dispatch({ type: 'set-accent', payload: value })}
      />
    </Stack>
  );
};

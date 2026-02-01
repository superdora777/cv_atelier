import type { ComponentType } from 'react';

import { usePreferences, type TemplateName } from '@entities/preferences/model';

import { ClassicTemplate } from '../ClassicTemplate';
import { EditorialTemplate } from '../EditorialTemplate';
import { MinimalTemplate } from '../MinimalTemplate';
import { ModernTemplate } from '../ModernTemplate';
import { TechTemplate } from '../TechTemplate';
import type { ResumeTemplateProps } from '../types';

const TEMPLATE_COMPONENTS: Record<TemplateName, ComponentType<ResumeTemplateProps>> = {
  classic: ClassicTemplate,
  editorial: EditorialTemplate,
  tech: TechTemplate,
  modern: ModernTemplate,
  minimal: MinimalTemplate,
};

export const TemplateRenderer = ({ resume }: ResumeTemplateProps) => {
  const { state } = usePreferences();
  const Component = TEMPLATE_COMPONENTS[state.template];

  return <Component resume={resume} />;
};

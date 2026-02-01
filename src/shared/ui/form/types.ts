export interface SelectFieldProps<T extends string> {
  label: string;
  value: T;
  options: readonly T[];
  onChange: (value: T) => void;
  wrapperClassName?: string;
  labelClassName?: string;
  controlClassName?: string;
}

export interface TextInputFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: 'text' | 'email' | 'url' | 'tel';
  placeholder?: string;
  wrapperClassName?: string;
  labelClassName?: string;
  controlClassName?: string;
}

export interface TextAreaFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  wrapperClassName?: string;
  labelClassName?: string;
  controlClassName?: string;
}

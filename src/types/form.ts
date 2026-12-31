import { SelectHTMLAttributes } from 'react';

export interface BaseFormProps {
  className?: string;
}

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectGroup {
  label: string;
  options: SelectOption[];
}

export type SelectOptions = readonly (SelectOption | SelectGroup)[];

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  options: SelectOptions;
  placeholder?: string;
  clearable?: boolean;
  containerClassName?: string;
  className?: string;
}

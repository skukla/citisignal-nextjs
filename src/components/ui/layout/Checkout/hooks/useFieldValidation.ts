'use client';

import type { TouchedFields } from '../types/forms';
import type { ValidationErrors } from '../types/validation';

interface UseFieldValidationOptions {
  isSubmitted: boolean;
  touchedFields: TouchedFields;
}

export function useFieldValidation<T>({ isSubmitted, touchedFields }: UseFieldValidationOptions) {
  const getFieldError = (
    fieldName: keyof T,
    errors: ValidationErrors<T> | undefined
  ): string | undefined => {
    if (!errors) return undefined;

    const shouldShowError = isSubmitted || touchedFields[fieldName as string];
    return shouldShowError ? errors[fieldName]?.message : undefined;
  };

  return { getFieldError };
}

import { ApiError } from '../services/api';
import type { ValidationErrors } from '../types/api';

export const getErrorMessage = (error: unknown): string => {
  if (error instanceof ApiError) {
    return error.message;
  }
  
  if (error instanceof Error) {
    return error.message;
  }
  
  return 'An unexpected error occurred';
};

export const getValidationErrors = (error: unknown): ValidationErrors | null => {
  if (error instanceof ApiError && error.errors) {
    if (typeof error.errors === 'object' && !Array.isArray(error.errors)) {
      return error.errors as ValidationErrors;
    }
  }
  
  return null;
};

export const getFirstValidationError = (errors: ValidationErrors): string | null => {
  const firstField = Object.keys(errors)[0];
  if (firstField && errors[firstField]?.length > 0) {
    return errors[firstField][0];
  }
  return null;
};

export const formatValidationErrors = (errors: ValidationErrors): string => {
  const errorMessages: string[] = [];
  
  Object.entries(errors).forEach(([field, messages]) => {
    if (messages && messages.length > 0) {
      errorMessages.push(`${field}: ${messages[0]}`);
    }
  });
  
  return errorMessages.join(', ');
};
import { useEffect } from 'react';
import type { UseFormSetError, Path } from 'react-hook-form';
import { ApiError } from '../services/api';
import { getValidationErrors } from '../utils/errorHandlers';

const fieldMapping: Record<string, string> = {
  'password_confirmation': 'confirmPassword',
};

interface SerializedError {
  message: string;
  errors?: any;
  statusCode?: number;
}

export const useFormErrors = <T extends Record<string, any>>(
  error: unknown,
  setError: UseFormSetError<T>,
  customFieldMapping?: Record<string, string>
) => {
  useEffect(() => {
    let validationErrors: any = null;
    
    if (error instanceof ApiError) {
      validationErrors = getValidationErrors(error);
    } else if (error && typeof error === 'object' && 'errors' in error) {
      // Handle serialized error from Redux
      const serializedError = error as SerializedError;
      validationErrors = serializedError.errors;
    }
    
    if (validationErrors) {
      const mapping = { ...fieldMapping, ...customFieldMapping };
      
      Object.entries(validationErrors).forEach(([field, messages]) => {
        if (messages && Array.isArray(messages) && messages.length > 0) {
          const formFieldName = mapping[field] || field;
          
          // Only set field errors for fields that likely exist in the form
          // Skip generic errors like 'credentials' that don't map to specific form fields
          const commonFormFields = ['email', 'password', 'name', 'confirmPassword', 'password_confirmation'];
          if (commonFormFields.includes(formFieldName) || customFieldMapping?.[field]) {
            setError(formFieldName as Path<T>, {
              type: 'server',
              message: messages[0],
            });
          }
        }
      });
    }
  }, [error, setError, customFieldMapping]);
};
import { useEffect } from 'react';
import type { UseFormSetError, Path } from 'react-hook-form';
import { ApiError } from '../services/api';
import { getValidationErrors } from '../utils/errorHandlers';

const fieldMapping: Record<string, string> = {
  'password_confirmation': 'confirmPassword',
};

export const useFormErrors = <T extends Record<string, any>>(
  error: unknown,
  setError: UseFormSetError<T>,
  customFieldMapping?: Record<string, string>
) => {
  useEffect(() => {
    if (error instanceof ApiError) {
      const validationErrors = getValidationErrors(error);
      
      if (validationErrors) {
        const mapping = { ...fieldMapping, ...customFieldMapping };
        
        Object.entries(validationErrors).forEach(([field, messages]) => {
          if (messages && messages.length > 0) {
            const formFieldName = mapping[field] || field;
            
            setError(formFieldName as Path<T>, {
              type: 'server',
              message: messages[0],
            });
          }
        });
      }
    }
  }, [error, setError, customFieldMapping]);
};
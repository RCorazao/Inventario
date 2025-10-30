import React from 'react';
import { getErrorMessage } from '../../utils/errorHandlers';

interface ErrorDisplayProps {
  error: unknown;
  className?: string;
}

const ErrorDisplay: React.FC<ErrorDisplayProps> = ({ error, className = '' }) => {
  if (!error) return null;

  const message = getErrorMessage(error);

  return (
    <div className={`bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm ${className}`}>
      {message}
    </div>
  );
};

export default ErrorDisplay;
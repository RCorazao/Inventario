import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

const Input: React.FC<InputProps> = ({
  label,
  error,
  helperText,
  className = '',
  id,
  ...props
}) => {
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className="space-y-2">
      {label && (
        <label htmlFor={inputId} className="block text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`w-full px-3 py-2 border-2 rounded-lg text-base transition-colors focus:outline-none ${
          error 
            ? 'border-red-500 focus:border-red-500' 
            : 'border-gray-300 focus:border-indigo-500'
        } ${className}`}
        {...props}
      />
      {error && (
        <span className="text-red-500 text-sm">{error}</span>
      )}
      {helperText && !error && (
        <span className="text-gray-500 text-sm">{helperText}</span>
      )}
    </div>
  );
};

export default Input;
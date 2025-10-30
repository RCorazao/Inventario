import React from 'react';

interface AlertProps {
  type: 'success' | 'error' | 'warning' | 'info';
  title?: string;
  children: React.ReactNode;
  className?: string;
}

const Alert: React.FC<AlertProps> = ({ type, title, children, className = '' }) => {
  const baseClasses = 'px-4 py-3 rounded-lg border text-sm';
  
  const typeClasses = {
    success: 'bg-green-50 border-green-200 text-green-700',
    error: 'bg-red-50 border-red-200 text-red-700',
    warning: 'bg-yellow-50 border-yellow-200 text-yellow-700',
    info: 'bg-blue-50 border-blue-200 text-blue-700',
  };

  return (
    <div className={`${baseClasses} ${typeClasses[type]} ${className}`}>
      {title && (
        <div className="font-medium mb-1">{title}</div>
      )}
      <div>{children}</div>
    </div>
  );
};

export default Alert;
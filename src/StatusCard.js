import React from 'react';

export const StatusCard = ({ children, variant = 'default', className = '' }) => {
  const baseStyles = 'p-4 rounded-lg shadow-md';
  const variants = {
    default: 'bg-[#2D3748]',
    success: 'bg-green-700/20 border border-green-500',
    warning: 'bg-yellow-600/20 border border-yellow-500',
  };

  return (
    <div className={`${baseStyles} ${variants[variant]} ${className}`}>
      {children}
    </div>
  );
};

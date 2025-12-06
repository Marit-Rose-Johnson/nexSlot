// src/ui/Button.js
import React from 'react';

export const Button = ({ children, variant = 'solid', className = '', icon, ...rest }) => {
  const baseStyles =
    'w-full py-3 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2';
  const variants = {
    solid: 'bg-green-600 hover:bg-green-700 text-white focus:ring-green-500',
    outline: 'border border-gray-600 text-gray-300 hover:bg-gray-700 hover:text-white focus:ring-gray-500',
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...rest}>
      {icon && <span>{icon}</span>}
      {children}
    </button>
  );
};

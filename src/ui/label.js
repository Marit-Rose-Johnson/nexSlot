import React from 'react';

export const Label = ({ children, className }) => (
  <label className={`block mb-1 ${className}`}>{children}</label>
);

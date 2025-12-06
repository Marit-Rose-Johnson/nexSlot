import React from 'react';

export const Avatar = ({ children, className }) => (
  <div className={`rounded-full overflow-hidden ${className}`}>{children}</div>
);

export const AvatarFallback = ({ children, className }) => (
  <div className={`flex items-center justify-center ${className}`}>{children}</div>
);

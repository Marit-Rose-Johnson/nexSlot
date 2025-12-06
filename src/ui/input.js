import React from 'react';

export const Input = (props) => (
  <input {...props} className={`border rounded p-2 ${props.className}`} />
);

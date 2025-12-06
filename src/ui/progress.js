import React from 'react';

export function Progress({ value, className = '' }) {
  return (
    <div className={`w-full bg-gray-700 rounded-full overflow-hidden ${className}`}>
      <div
        className="h-full bg-[#38A169] transition-all duration-500"
        style={{ width: `${value}%` }}
      />
    </div>
  );
}

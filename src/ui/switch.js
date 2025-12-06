import React, { useState } from 'react';

export const Switch = ({ defaultChecked = false }) => {
  const [checked, setChecked] = useState(defaultChecked);
  return (
    <button
      onClick={() => setChecked(!checked)}
      className={`w-10 h-5 rounded-full ${checked ? 'bg-green-500' : 'bg-gray-400'}`}
    >
      <div
        className={`w-5 h-5 bg-white rounded-full transform transition-transform ${checked ? 'translate-x-5' : 'translate-x-0'}`}
      />
    </button>
  );
};

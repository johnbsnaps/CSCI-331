// app/components/Counter.jsx
'use client';

import { useState } from 'react';

export default function Counter({ step, buttonColor }) {
  const [count, setCount] = useState(0);

  function handleClick() {
    const next = count + step;
    // reset to 0 whenever value exceeds 10
    setCount(next > 10 ? 0 : next);
  }

  return (
    <div
      style={{
        border: '1px solid #ccc',
        padding: '10px',
        marginBottom: '10px',
        display: 'inline-block',
        marginRight: '10px',
      }}
    >
      <p>Count: {count}</p>
      <button
        onClick={handleClick}
        style={{
          backgroundColor: buttonColor,
          color: 'white',
          padding: '8px 12px',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
        }}
      >
        +{step}
      </button>
    </div>
  );
}
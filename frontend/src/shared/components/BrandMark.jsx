import React from 'react';

export function BrandMark({size = 22}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M2.7 8.4L21.3 8.4L19.35 21.9L4.65 21.9Z" fill="currentColor" />
      <path d="M3.9 8.4L2.7 5.4L21.3 5.4L20.1 8.4Z" fill="currentColor" />
      <path d="M12 6.3c0-3.6 2.55-5.7 6-6.45-0.3 3.6-2.55 5.7-6 6.45z" fill="currentColor" />
    </svg>
  );
}

import React from 'react';

export function BrandMark({size = 22}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M5 10h14l-1.5 9h-11z" fill="currentColor" />
      <path d="M5.5 10l-.7-2h14.4l-.7 2z" fill="currentColor" />
      <path d="M12 7c0-3 2-4.5 5-5 -0.3 3-2 4.5-5 5z" fill="currentColor" opacity="0.7" />
      <path d="M12 7c0-3-2-4.5-5-5 0.3 3 2 4.5 5 5z" fill="currentColor" opacity="0.5" />
    </svg>
  );
}

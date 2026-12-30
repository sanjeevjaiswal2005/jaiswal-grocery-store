import React from 'react';

export function BrandMark({size = 22}) {
  return <img src="/brand-icon-solid.png" width={size} height={size} alt="Jaiswal Sales" style={{objectFit: 'contain', borderRadius: '22%'}}/>;
}

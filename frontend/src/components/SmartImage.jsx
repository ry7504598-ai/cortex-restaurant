import { useState } from 'react';

export default function SmartImage({ alt, className = '', ...props }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <img
      {...props}
      alt={alt}
      className={`smart-image ${loaded ? 'is-loaded' : ''} ${className}`}
      onLoad={() => setLoaded(true)}
      decoding="async"
    />
  );
}

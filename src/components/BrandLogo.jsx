import React, { useState } from 'react';

// simpleicons CDN logo with a colored-initials fallback (never a broken image).
export default function BrandLogo({ slug, label, color, initials, bg, size = 16 }) {
  const [failed, setFailed] = useState(false);

  if (!slug || failed) {
    const text = initials || (label || '?').slice(0, 2).toUpperCase();
    return (
      <span
        className="inline-flex items-center justify-center rounded-md font-bold text-white shrink-0"
        style={{
          width: size,
          height: size,
          fontSize: Math.max(7, size * 0.42),
          background: bg || (color ? `#${color}` : '#0F2A43'),
        }}
        title={label}
      >
        {text}
      </span>
    );
  }

  return (
    <img
      src={`https://cdn.simpleicons.org/${slug}${color ? `/${color}` : ''}`}
      alt={label || slug}
      title={label}
      width={size}
      height={size}
      className="shrink-0"
      onError={() => setFailed(true)}
    />
  );
}

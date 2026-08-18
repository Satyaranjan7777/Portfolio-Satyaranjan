import React from 'react';

const TechBadge = ({ name, color }) => (
  <span
    className="px-2.5 py-1 rounded-lg text-[10px] font-mono border tracking-wide
               transition-all duration-200 hover:scale-105 inline-flex items-center gap-1.5"
    style={{
      borderColor: color ? `${color}35` : 'var(--theme-primary)',
      backgroundColor: color ? `${color}10` : 'color-mix(in srgb, var(--theme-primary) 10%, transparent)',
      color: color || 'var(--theme-primary)',
    }}
  >
    <span 
      className="w-1.5 h-1.5 rounded-full" 
      style={{ backgroundColor: color || 'var(--theme-primary)' }} 
    />
    <span>{name}</span>
  </span>
);

export default React.memo(TechBadge);

import React from 'react';

interface DividerProps {
  className?: string;
  label?: string;
}

export default function Divider({ className = '', label }: DividerProps) {
  if (label) {
    return (
      <div className={`flex items-center gap-4 ${className}`}>
        <div className="flex-1 h-px bg-brand-gray/15" />
        <span className="text-[12px] text-brand-gray uppercase tracking-widest font-heading">{label}</span>
        <div className="flex-1 h-px bg-brand-gray/15" />
      </div>
    );
  }
  return <div className={`h-px bg-brand-gray/15 w-full ${className}`} />;
}

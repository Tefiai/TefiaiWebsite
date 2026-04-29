import React from 'react';

export default function SectionLabel({ children }) {
  return (
    <p className="text-xs font-medium tracking-[0.3em] uppercase text-primary mb-4">
      {children}
    </p>
  );
}
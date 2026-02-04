'use client';

import React from 'react';

export const Timeline = ({ items }: { items: { label: string; date: string }[] }) => {
  return (
    <div className="space-y-3">
      {items.map((it, idx) => (
        <div key={idx} className="flex justify-between items-center text-sm">
          <span className="text-gray-600">{it.label}</span>
          <span className="font-medium">{new Date(it.date).toLocaleString()}</span>
        </div>
      ))}
    </div>
  );
};

export default Timeline;

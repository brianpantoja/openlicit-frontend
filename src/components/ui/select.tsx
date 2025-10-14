// src/components/ui/select.tsx
import React from 'react';

export const Select = ({ children }: { children: React.ReactNode }) => (
  <select>{children}</select>
);

export const SelectTrigger = ({ children }: { children: React.ReactNode }) => (
  <button>{children}</button>
);

export const SelectValue = ({ value }: { value: string }) => <span>{value}</span>;

export const SelectContent = ({ children }: { children: React.ReactNode }) => (
  <div>{children}</div>
);

export const SelectItem = ({ value, children }: { value: string; children: React.ReactNode }) => (
  <option value={value}>{children}</option>
);

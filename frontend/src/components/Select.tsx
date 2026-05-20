import { SelectHTMLAttributes } from 'react';

export const Select = ({ className = '', children, ...props }: SelectHTMLAttributes<HTMLSelectElement>) => (
  <select
    className={`w-full rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm outline-none focus:border-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white ${className}`}
    {...props}
  >
    {children}
  </select>
);

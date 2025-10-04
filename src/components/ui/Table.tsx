import { ReactNode } from 'react';

interface TableProps {
  children: ReactNode;
  className?: string;
}

interface TableHeaderProps {
  children: ReactNode;
  className?: string;
}

interface TableBodyProps {
  children: ReactNode;
  className?: string;
}

interface TableRowProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

interface TableCellProps {
  children: ReactNode;
  className?: string;
  align?: 'left' | 'center' | 'right';
}

export function Table({ children, className = '' }: TableProps) {
  return (
    <div className="overflow-x-auto">
      <table className={`w-full ${className}`}>{children}</table>
    </div>
  );
}

export function TableHeader({ children, className = '' }: TableHeaderProps) {
  return (
    <thead className={`bg-gray-50 dark:bg-gray-700 ${className}`}>
      {children}
    </thead>
  );
}

export function TableBody({ children, className = '' }: TableBodyProps) {
  return (
    <tbody
      className={`divide-y divide-gray-200 dark:divide-gray-600 ${className}`}
    >
      {children}
    </tbody>
  );
}

export function TableRow({
  children,
  className = '',
  hover = true,
}: TableRowProps) {
  const hoverClasses = hover
    ? 'hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-150'
    : '';

  return <tr className={`${hoverClasses} ${className}`}>{children}</tr>;
}

export function TableCell({
  children,
  className = '',
  align = 'left',
}: TableCellProps) {
  const alignClasses = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  };

  return (
    <td
      className={`
      px-6 py-4 text-sm
      text-gray-900 dark:text-gray-100
      ${alignClasses[align]}
      ${className}
    `}
    >
      {children}
    </td>
  );
}

export function TableHeaderCell({
  children,
  className = '',
  align = 'left',
}: TableCellProps) {
  const alignClasses = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  };

  return (
    <th
      className={`
      px-6 py-4 text-left text-sm font-semibold
      text-gray-900 dark:text-gray-100
      ${alignClasses[align]}
      ${className}
    `}
    >
      {children}
    </th>
  );
}

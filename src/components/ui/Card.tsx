import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  padding?: 'sm' | 'md' | 'lg' | 'none';
  hover?: boolean;
}

export default function Card({
  children,
  className = '',
  padding = 'md',
  hover = false,
}: CardProps) {
  const paddingClasses = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
    none: '',
  };

  const hoverClasses = hover
    ? 'transition-shadow duration-200 hover:shadow-md dark:hover:shadow-lg'
    : '';

  return (
    <div
      className={`
      bg-white dark:bg-gray-800 
      rounded-lg shadow-sm dark:shadow-gray-900/20
      border border-gray-200 dark:border-gray-700
      ${paddingClasses[padding]} 
      ${hoverClasses}
      ${className}
    `}
    >
      {children}
    </div>
  );
}

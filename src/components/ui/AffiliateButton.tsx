import { ReactNode } from 'react';

interface AffiliateButtonProps {
  children: ReactNode;
  href: string;
  merchant: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function AffiliateButton({
  children,
  href,
  merchant,
  className = '',
  size = 'sm',
}: AffiliateButtonProps) {
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`
        inline-flex items-center justify-center
        font-medium rounded-md border border-transparent
        text-white bg-green-600
        hover:bg-green-700 focus:outline-none focus:ring-2 
        focus:ring-green-500 focus:ring-offset-2
        transition-colors duration-200
        dark:bg-green-500 dark:hover:bg-green-600
        ${sizeClasses[size]}
        ${className}
      `}
      aria-label={`Shop ${merchant} - Opens in new tab`}
    >
      {children}
    </a>
  );
}

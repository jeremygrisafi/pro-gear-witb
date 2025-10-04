import { ReactNode, ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}: ButtonProps) {
  const variantClasses = {
    primary: `
      bg-green-600 text-white border-transparent
      hover:bg-green-700 focus:ring-green-500
      dark:bg-green-500 dark:hover:bg-green-600
    `,
    secondary: `
      bg-gray-600 text-white border-transparent
      hover:bg-gray-700 focus:ring-gray-500
      dark:bg-gray-500 dark:hover:bg-gray-600
    `,
    outline: `
      bg-transparent text-gray-700 border-gray-300
      hover:bg-gray-50 focus:ring-green-500
      dark:text-gray-300 dark:border-gray-600 dark:hover:bg-gray-700
    `,
    ghost: `
      bg-transparent text-gray-700 border-transparent
      hover:bg-gray-100 focus:ring-green-500
      dark:text-gray-300 dark:hover:bg-gray-700
    `,
  };

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  return (
    <button
      className={`
        inline-flex items-center justify-center
        font-medium rounded-lg border
        transition-colors duration-200
        focus:outline-none focus:ring-2 focus:ring-offset-2
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}

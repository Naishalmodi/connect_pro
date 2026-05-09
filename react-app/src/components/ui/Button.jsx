import React from 'react';
import { cn } from '../../utils/cn';

const Button = React.forwardRef(({ className, variant = 'primary', size = 'md', ...props }, ref) => {
  const variants = {
    primary: 'bg-secondary text-on-secondary hover:opacity-90 active:scale-[0.98]',
    secondary: 'bg-secondary-container text-on-secondary-container hover:bg-opacity-80 active:scale-[0.98]',
    outline: 'border border-outline-variant text-primary hover:bg-surface-container active:scale-[0.98]',
    ghost: 'text-primary hover:bg-surface-container active:scale-[0.95]',
  };

  const sizes = {
    sm: 'px-sm py-xs text-body-sm rounded-lg',
    md: 'px-md py-sm text-body-md rounded-xl',
    lg: 'px-xl py-md text-h3 rounded-xl',
    icon: 'p-sm rounded-full',
  };

  return (
    <button
      ref={ref}
      className={cn(
        'inline-flex items-center justify-center transition-all duration-200 focus:outline-none disabled:opacity-50 disabled:pointer-events-none',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  );
});

Button.displayName = 'Button';

export default Button;

import React from 'react';
import { cn } from '../../utils/cn';

const Card = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "bg-surface-container-lowest rounded-xl shadow-[0px_4px_12px_rgba(26,43,60,0.08)] border border-transparent transition-all duration-200",
      className
    )}
    {...props}
  />
));

Card.displayName = "Card";

export default Card;

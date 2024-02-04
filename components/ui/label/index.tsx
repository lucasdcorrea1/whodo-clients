import { Root as LabelRoot } from '@radix-ui/react-label';
import React from 'react';
import { cn } from '@/utils/utils';

interface LabelProps extends React.ComponentPropsWithoutRef<typeof LabelRoot> {
  className?: string;
}

const Label = React.forwardRef<HTMLDivElement, LabelProps>(
  ({ className, ...props }, ref) => (
    <LabelRoot
      ref={ref}
      className={cn(
        'text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70',
        className
      )}
      {...props}
    />
  )
);

Label.displayName = 'Label';

export { Label };
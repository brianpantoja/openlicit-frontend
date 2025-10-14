'use client';

import * as React from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { cn } from '@/shared/lib/utils';

export const Sheet = DialogPrimitive.Root;
export const SheetTrigger = DialogPrimitive.Trigger;
export const SheetClose = DialogPrimitive.Close;

export const SheetContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> & {
    side?: 'top' | 'bottom' | 'left' | 'right';
  }
>(({ className, children, side = 'right', ...props }, ref) => (
  <DialogPrimitive.Portal>
    <DialogPrimitive.Overlay
      className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0"
    />
    <DialogPrimitive.Content
  ref={ref}
  className={cn(
    'fixed z-50 gap-4 bg-white p-6 shadow-lg transition ease-in-outdata-[state=open]:animate-in data-[state=closed]:animate-out',
      
    {
      'inset-y-0 right-0 h-full w-3/4 sm:max-w-sm': side === 'right',
      'inset-y-0 left-0 h-full w-3/4 sm:max-w-sm': side === 'left',
      'inset-x-0 bottom-0 h-1/3': side === 'bottom',
      'inset-x-0 top-0 h-1/3': side === 'top',
    },
    className
  )}
  {...props}
>
  {/* Título accesible */}
  <DialogPrimitive.Title className="sr-only">dfsd</DialogPrimitive.Title>

  {children}
</DialogPrimitive.Content>
  </DialogPrimitive.Portal>
));
SheetContent.displayName = 'SheetContent';

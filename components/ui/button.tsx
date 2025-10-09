import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ring)] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'bg-[var(--color-brand)] text-white shadow-md hover:bg-[var(--color-brand)]/90 hover:scale-[1.02] active:scale-[0.98]',
        destructive: 'bg-[var(--color-destructive)] text-[var(--color-destructive-foreground)] shadow-md hover:bg-[var(--color-destructive)]/90',
        outline: 'border-2 border-[var(--color-brand)] bg-transparent text-[var(--color-brand)] hover:bg-[var(--color-brand)] hover:text-white',
        secondary: 'bg-[var(--color-secondary)] text-white shadow-md hover:bg-[var(--color-secondary)]/90',
        ghost: 'hover:bg-[var(--color-muted)] hover:text-[var(--color-foreground)]',
        link: 'text-[var(--color-brand)] underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-11 px-6 py-2.5',
        sm: 'h-9 rounded-md px-4 text-xs',
        lg: 'h-12 rounded-lg px-8 text-base',
        icon: 'h-11 w-11',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'

export { Button, buttonVariants }

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-medium transition-[color,background-color,box-shadow,transform,border-color] duration-300 ease-out-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35 focus-visible:ring-offset-2 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-b from-brand to-brand-600 text-white shadow-soft hover:from-brand hover:to-brand-700 hover:shadow-lift focus-visible:ring-offset-white dark:focus-visible:ring-offset-neutral-950",
        secondary:
          "border-2 border-neutral-300 bg-white text-neutral-950 shadow-sm hover:border-neutral-400 hover:bg-neutral-50 dark:border-neutral-500 dark:bg-neutral-900 dark:text-white dark:hover:border-neutral-400 dark:hover:bg-neutral-800",
        ghost:
          "text-neutral-900 hover:bg-neutral-100 dark:text-white dark:hover:bg-white/10 dark:hover:text-white",
        outline:
          "border-2 border-neutral-300 bg-white text-neutral-950 hover:bg-neutral-50 dark:border-neutral-500 dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:hover:text-white",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-lg px-3 text-xs",
        lg: "h-11 rounded-xl px-6 text-[15px]",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };

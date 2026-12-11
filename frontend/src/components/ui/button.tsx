import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[10px] font-semibold tracking-[-0.015em] transition-all duration-200 ease-out hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-paper disabled:pointer-events-none disabled:opacity-50 active:translate-y-0 active:scale-[0.98]",
  {
    variants: {
      variant: {
        primary:
          "border border-ink bg-ink text-paper shadow-[0_2px_6px_rgba(0,0,0,0.12)] hover:border-accent/70 hover:bg-navy hover:text-paper hover:shadow-[0_0_0_3px_rgba(97,132,216,0.22),0_10px_24px_-8px_rgba(23,37,84,0.45)]",
        outline:
          "border border-ink/15 bg-paper text-ink shadow-[0_1px_2px_rgba(0,0,0,0.04)] hover:border-accent hover:bg-navy/[0.04] hover:text-navy hover:shadow-[0_0_0_3px_rgba(97,132,216,0.14)]",
      },
      size: {
        default: "h-10 px-4 text-sm",
        large: "h-12 px-6 text-[0.95rem]",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
);

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  };

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };

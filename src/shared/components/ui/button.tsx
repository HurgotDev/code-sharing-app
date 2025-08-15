import React from "react";
import {cva, type VariantProps} from "class-variance-authority";

import {cn} from "@/shared/lib/utils";

const buttonVariants = cva(
  "z-10 rounded-full text-lg font-semibold text-white disabled:cursor-not-allowed disabled:bg-foreground-muted disabled:opacity-70",
  {
    variants: {
      variant: {
        default: "bg-primary px-4 py-2",
        link: "flex items-center gap-2 p-2 text-foreground-muted/60",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({children, className, variant, ...props}, ref) => {
    return (
      <button
        ref={ref}
        type="button"
        {...props}
        className={cn(
          buttonVariants({
            variant,
            className,
          }),
        )}
      >
        {children}
      </button>
    );
  },
);

Button.displayName = "Button";

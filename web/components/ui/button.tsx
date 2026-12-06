import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * PlexTech buttons are pill-shaped.
 * - outline: white fill, thin orange border, orange semibold text (matches "Members Portal")
 * - gradient: brand gradient fill for the one main action on a page ("Log a question")
 * - ghost / link: quiet actions
 */
const buttonVariants = cva(
  "inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        outline:
          "border border-primary/70 bg-background text-primary hover:-translate-y-0.5 hover:border-primary hover:bg-accent-soft hover:shadow-card",
        gradient:
          "bg-brand-gradient text-white shadow-card hover:-translate-y-0.5 hover:shadow-card-hover hover:brightness-105",
        ghost: "text-muted-foreground hover:bg-muted hover:text-heading",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-8 px-3.5 text-sm",
        md: "h-10 px-5 text-[15px]",
        lg: "h-12 px-7 text-base",
        icon: "size-10",
      },
    },
    defaultVariants: { variant: "outline", size: "md" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /** Render the child element (e.g. a Link) with button styles. */
  asChild?: boolean;
}

export function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

export { buttonVariants };

import { cn } from "../../internal";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot as SlotPrimitive } from "@radix-ui/react-slot";
import * as React from "react";

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {
  asChild?: boolean;
  dotClassName?: string;
  disabled?: boolean;
}

export interface BadgeButtonProps
  extends React.ButtonHTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeButtonVariants> {
  asChild?: boolean;
}

export type BadgeDotProps = React.HTMLAttributes<HTMLSpanElement>;

const badgeVariants = cva(
  "inline-flex items-center justify-center border border-transparent font-medium focus:outline-hidden focus:ring-2 focus:ring-ring focus:ring-offset-2 whitespace-nowrap max-w-full overflow-hidden text-ellipsis [&_svg]:-ms-px [&_svg]:shrink-0 [&>span:not([data-slot])]:min-w-0 [&>span:not([data-slot])]:truncate",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        primary: "bg-primary text-primary-foreground",
        secondary: "bg-primary text-primary-foreground",
        success:
          "bg-[var(--color-success-accent,var(--color-green-500))] text-[var(--color-success-foreground,var(--color-white))]",
        warning:
          "bg-[var(--color-warning-accent,var(--color-yellow-500))] text-[var(--color-warning-foreground,var(--color-white))]",
        info: "bg-[var(--color-info-accent,var(--color-violet-500))] text-[var(--color-info-foreground,var(--color-white))]",
        outline:
          "bg-transparent border border-border text-secondary-foreground",
        destructive: "bg-destructive text-destructive-foreground",
      },
      appearance: {
        default: "",
        light: "",
        outline: "",
        ghost: "border-transparent bg-transparent",
      },
      disabled: {
        true: "opacity-50 pointer-events-none",
      },
      size: {
        lg: "rounded-md px-[0.5rem] h-7 min-w-7 gap-1.5 text-xs [&_svg]:size-3.5",
        md: "rounded-md px-[0.45rem] h-6 min-w-6 gap-1.5 text-xs [&_svg]:size-3.5 ",
        sm: "rounded-sm px-[0.325rem] h-5 min-w-5 gap-1 text-[0.6875rem] leading-[0.75rem] [&_svg]:size-3",
        xs: "rounded-sm px-[0.25rem] h-4 min-w-4 gap-1 text-[0.625rem] leading-[0.5rem] [&_svg]:size-3",
      },
      shape: {
        default: "",
        circle: "rounded-full",
      },
    },
    compoundVariants: [
      /* Light */
      {
        variant: "default",
        appearance: "light",
        className:
          "text-[var(--color-primary-accent,var(--color-blue-700))] border-[var(--color-primary-soft,var(--color-blue-100))]/80 bg-[var(--color-primary-soft,var(--color-blue-50))]/80 dark:bg-[var(--color-primary-soft,var(--color-blue-950))]/80 dark:border-[var(--color-primary-soft,var(--color-blue-900))]/80 dark:text-[var(--color-primary-soft,var(--color-blue-600))]",
      },
      {
        variant: "primary",
        appearance: "light",
        className:
          "text-[var(--color-primary-accent,var(--color-blue-700))] border-[var(--color-primary-soft,var(--color-blue-100))]/80 bg-[var(--color-primary-soft,var(--color-blue-50))]/80 dark:bg-[var(--color-primary-soft,var(--color-blue-950))]/80 dark:border-[var(--color-primary-soft,var(--color-blue-900))]/80 dark:text-[var(--color-primary-soft,var(--color-blue-600))]",
      },
      {
        variant: "secondary",
        appearance: "light",
        className: "bg-muted text-muted-foreground",
      },
      {
        variant: "success",
        appearance: "light",
        className:
          "text-[var(--color-success-accent,var(--color-green-800))] border-[var(--color-success-soft,var(--color-green-200))]/80 bg-[var(--color-success-soft,var(--color-green-100))]/80 dark:bg-[var(--color-success-soft,var(--color-green-700))]/80 dark:border-[var(--color-success-soft,var(--color-green-900))]/80 dark:text-[var(--color-success-soft,var(--color-green-200))]",
      },
      {
        variant: "warning",
        appearance: "light",
        className:
          "text-[var(--color-warning-accent,var(--color-yellow-700))] border-[var(--color-warning-soft,var(--color-yellow-200))]/80 bg-[var(--color-warning-soft,var(--color-yellow-100))]/80 dark:bg-[var(--color-warning-soft,var(--color-yellow-950))]/80 dark:border-[var(--color-warning-soft,var(--color-yellow-900))]/80 dark:text-[var(--color-warning-soft,var(--color-yellow-600))]",
      },
      {
        variant: "info",
        appearance: "light",
        className:
          "text-[var(--color-info-accent,var(--color-violet-700))] border-[var(--color-info-soft,var(--color-violet-200))]/80 bg-[var(--color-info-soft,var(--color-violet-100))]/80 dark:bg-[var(--color-info-soft,var(--color-violet-950))]/80 dark:border-[var(--color-info-soft,var(--color-violet-900))]/80 dark:text-[var(--color-info-soft,var(--color-violet-400))]",
      },
      {
        variant: "destructive",
        appearance: "light",
        className:
          "text-[var(--color-destructive-accent,var(--color-red-700))] border-[var(--color-destructive-soft,var(--color-red-200))]/80 bg-[var(--color-destructive-soft,var(--color-red-100))]/80 dark:bg-red-900/80 dark:border-[var(--color-destructive-soft,var(--color-red-900))]/80 dark:text-[var(--color-destructive-soft,var(--color-red-200))]",
      },
      /* Outline */
      {
        variant: "default",
        appearance: "outline",
        className:
          "text-[var(--color-primary-accent,var(--color-blue-700))] border-[var(--color-primary-soft,var(--color-blue-100))]/80 bg-[var(--color-primary-soft,var(--color-blue-50))]/80 dark:bg-[var(--color-primary-soft,var(--color-blue-950))]/80 dark:border-[var(--color-primary-soft,var(--color-blue-900))]/80 dark:text-[var(--color-foreground,var(--color-blue-600))]",
      },
      {
        variant: "primary",
        appearance: "outline",
        className:
          "text-[var(--color-primary-accent,var(--color-blue-700))] border-[var(--color-primary-soft,var(--color-blue-100))]/80 bg-[var(--color-primary-soft,var(--color-blue-50))]/80 dark:bg-[var(--color-primary-soft,var(--color-blue-950))]/80 dark:border-[var(--color-primary-soft,var(--color-blue-900))]/80 dark:text-[var(--color-primary-soft,var(--color-blue-600))]",
      },
      {
        variant: "secondary",
        appearance: "outline",
        className: "border-border bg-muted text-muted-foreground",
      },
      {
        variant: "success",
        appearance: "outline",
        className:
          "text-[var(--color-success-accent,var(--color-green-700))] border-[var(--color-success-soft,var(--color-green-200))]/80 bg-[var(--color-success-soft,var(--color-green-50))]/80 dark:bg-[var(--color-success-soft,var(--color-green-950))]/80 dark:border-[var(--color-success-soft,var(--color-green-900))]/80 dark:text-[var(--color-success-soft,var(--color-green-600))]",
      },
      {
        variant: "warning",
        appearance: "outline",
        className:
          "text-[var(--color-warning-accent,var(--color-yellow-700))] border-[var(--color-warning-soft,var(--color-yellow-200))]/80 bg-[var(--color-warning-soft,var(--color-yellow-50))]/80 dark:bg-[var(--color-warning-soft,var(--color-yellow-950))]/80 dark:border-[var(--color-warning-soft,var(--color-yellow-900))]/80 dark:text-[var(--color-warning-soft,var(--color-yellow-600))]",
      },
      {
        variant: "info",
        appearance: "outline",
        className:
          "text-[var(--color-info-accent,var(--color-violet-700))] border-[var(--color-info-soft,var(--color-violet-100))]/80 bg-[var(--color-info-soft,var(--color-violet-50))]/80 dark:bg-[var(--color-info-soft,var(--color-violet-950))]/80 dark:border-[var(--color-info-soft,var(--color-violet-900))]/80 dark:text-[var(--color-info-soft,var(--color-violet-400))]",
      },
      {
        variant: "destructive",
        appearance: "outline",
        className:
          "text-[var(--color-destructive-accent,var(--color-red-700))] border-[var(--color-destructive-soft,var(--color-red-100))]/80 bg-[var(--color-destructive-soft,var(--color-red-50))]/80 dark:bg-[var(--color-destructive-soft,var(--color-red-950))]/80 dark:border-[var(--color-destructive-soft,var(--color-red-900))]/80 dark:text-[var(--color-destructive-soft,var(--color-red-100))]",
      },
      /* Ghost */
      {
        variant: "default",
        appearance: "ghost",
        className: "text-primary",
      },
      {
        variant: "primary",
        appearance: "ghost",
        className: "text-primary",
      },
      {
        variant: "secondary",
        appearance: "ghost",
        className: "text-secondary-foreground",
      },
      {
        variant: "success",
        appearance: "ghost",
        className: "text-[var(--color-success-accent,var(--color-green-500))]",
      },
      {
        variant: "warning",
        appearance: "ghost",
        className: "text-[var(--color-warning-accent,var(--color-yellow-500))]",
      },
      {
        variant: "info",
        appearance: "ghost",
        className: "text-[var(--color-info-accent,var(--color-violet-500))]",
      },
      {
        variant: "destructive",
        appearance: "ghost",
        className: "text-destructive",
      },

      { size: "lg", appearance: "ghost", className: "px-0" },
      { size: "md", appearance: "ghost", className: "px-0" },
      { size: "sm", appearance: "ghost", className: "px-0" },
      { size: "xs", appearance: "ghost", className: "px-0" },
    ],
    defaultVariants: {
      variant: "default",
      appearance: "outline",
      size: "md",
    },
  },
);

const badgeButtonVariants = cva(
  "cursor-pointer inline-flex items-center justify-center leading-none size-3.5 [&>svg]:opacity-100! [&>svg]:size-3.5 p-0 rounded-md -me-0.5 opacity-60 hover:opacity-100",
  {
    variants: {
      variant: {
        default: "",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

const Badge = React.forwardRef<
  HTMLSpanElement,
  React.ComponentProps<"span"> &
    VariantProps<typeof badgeVariants> & { asChild?: boolean }
>(
  (
    {
      className,
      variant,
      size,
      appearance,
      shape,
      asChild = false,
      disabled,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? SlotPrimitive : "span";

    return (
      <Comp
        ref={ref}
        data-slot="badge"
        className={cn(
          badgeVariants({ variant, size, appearance, shape, disabled }),
          className,
        )}
        {...props}
      />
    );
  },
);
Badge.displayName = "Badge";

const BadgeButton = React.forwardRef<
  HTMLSpanElement,
  React.ComponentProps<"span"> &
    VariantProps<typeof badgeButtonVariants> & { asChild?: boolean }
>(({ className, variant, asChild = false, ...props }, ref) => {
  const Comp = asChild ? SlotPrimitive : "span";
  return (
    <Comp
      ref={ref}
      data-slot="badge-button"
      className={cn(badgeButtonVariants({ variant, className }))}
      role="button"
      {...props}
    />
  );
});
BadgeButton.displayName = "BadgeButton";

function BadgeDot({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="badge-dot"
      className={cn(
        "size-1.5 rounded-full bg-[currentColor] opacity-75",
        className,
      )}
      {...props}
    />
  );
}

export { Badge, BadgeButton, BadgeDot, badgeVariants };

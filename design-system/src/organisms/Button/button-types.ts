import type { HTMLMotionProps } from "motion/react";
import type { ReactNode } from "react";
import type { VariantProps } from "tailwind-variants";
import type { button } from "./button-variants";

export type ButtonState = "success" | "error" | "loading" | "disabled" | null;

export type { MutableRef, ReadonlyRef } from "../../internal";

export type ButtonSizeProp = VariantProps<typeof button>["size"];

/** Horizontal alignment of icon + label (main axis for `inline-flex` row). */
export type ButtonContentAlign = "left" | "center" | "right";

export interface ButtonProps
  extends Omit<
      HTMLMotionProps<"button">,
      keyof VariantProps<typeof button> | "children"
    >,
    Omit<VariantProps<typeof button>, "state"> {
  readonly children?: ReactNode;
  /** Render as child element (polymorphic button) */
  readonly asChild?: boolean;
  readonly icon?: string;
  readonly iconClassName?: string;
  readonly iconPosition?: "left" | "right";
  /** Enable squircle shape with soft corners instead of regular border-radius */
  readonly squircle?: boolean;
  /** Smoothing strength for squircle effect (sm, md, lg) */
  readonly squircleSmoothing?: "sm" | "md" | "lg";
  /** Enable ripple effect on click */
  readonly enableRipple?: boolean;
  /** Custom ripple color (defaults to white for dark buttons, black for light buttons) */
  readonly rippleColor?: string;
  /** Duration of ripple animation (default: 600ms) */
  readonly rippleDuration?: string;
  /** Enable zoom effect on hover - options: true (default zoom), "elastic" (for elastic zoom), or false */
  readonly hoverZoom?: boolean | "elastic";
  /** Enable zoom effect on click (default: true) */
  readonly clickZoom?: boolean;
  /** Shiny effect mode: "hover" (default), "permanent", or false */
  readonly shiny?: false | "hover" | "permanent";
  /** Override the primary color for brand buttons */
  readonly brandColor?: string;
  /** Button state */
  readonly state?: ButtonState;
  /** Loading spinner type */
  readonly loadingSpinner?: "default" | "alt" | "infinity" | "twist";
  /** Loading text to show (defaults to "Loading...") */
  readonly loadingText?: string;
  /** Success text to show (defaults to "Success!") */
  readonly successText?: string;
  /** Error text to show (defaults to "Error!") */
  readonly errorText?: string;
  /** Enable instant loading state on click */
  readonly instantLoading?: boolean;
  /** Timeout in milliseconds for loading state before showing error (default: 10000) */
  readonly loadingTimeout?: number;
  /** Custom error message when loading timeout is reached */
  readonly timeoutErrorText?: string;
  /** Callback when loading timeout is reached */
  readonly onLoadingTimeout?: () => void;
  /** Callback when loading starts */
  readonly onLoadingStart?: () => void;
  /** Minimum width to prevent content shifting during state changes */
  readonly minWidth?: string | number;
  /** Show retry option when in error state */
  readonly showRetry?: boolean;
  /** Custom retry text (defaults to "Try again") */
  readonly retryText?: string;
  /** Callback when retry is clicked */
  readonly onRetry?: () => void;
  /** Allow button to be clicked in final states (success/error). Default is false */
  readonly clickableInFinalState?: boolean;
  /** Full width variant */
  readonly fullWidth?: boolean;
  /**
   * Align icon + label inside the control. Defaults to `center`.
   * Also updates root `justify-*` so multi-child / flattened layouts stay consistent.
   */
  readonly contentAlign?: ButtonContentAlign;
  /** Trailing chevron for ghost menu triggers (e.g. header "New"). */
  readonly menuChevron?: boolean;
  /**
   * Tooltip content. Icon-only buttons (`size="icon"`, or `icon` with no
   * text children) derive it automatically from `title`/`aria-label`; pass
   * a node to override, or `false` to opt out. Skipped when the button is
   * already wrapped by a `TooltipTrigger`. When `title` (or a string
   * `tooltip`) supplies the tooltip, it is copied to `aria-label` (and the
   * native hint dropped) so the accessible name survives.
   */
  readonly tooltip?: ReactNode | false;
}

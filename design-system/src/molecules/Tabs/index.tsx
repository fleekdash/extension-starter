/**
 * Tabs Component - V2.2
 *
 * Accessible tabs using Radix UI primitives.
 * Migrated from V2 with all features preserved.
 *
 * `TabsTrigger` accepts `animated` (default true): the active tab gets a
 * sliding `bg-primary` pill via a shared `layoutId` (same pattern as the
 * sidebar active indicator). Reduced-motion users get an instant jump
 * through the global `MotionConfig`; `animated={false}` restores the
 * static active background byte-for-byte.
 *
 * @version 2.2.0
 */

"use client";

import { motion, useReducedMotion } from "motion/react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import * as React from "react";

import { cn } from "../../internal";

interface TabsMotionContextValue {
  /** Currently selected tab value (controlled or internally tracked). */
  readonly value: string | undefined;
  /** Unique id per Tabs tree — scopes the shared pill `layoutId`. */
  readonly listId: string;
}

const TabsMotionContext = React.createContext<TabsMotionContextValue | null>(
  null,
);

function Tabs({
  className,
  value,
  defaultValue,
  onValueChange,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Root>) {
  const [internalValue, setInternalValue] = React.useState<string | undefined>(
    defaultValue,
  );
  const listId = React.useId();
  const currentValue = value ?? internalValue;

  const handleValueChange = React.useCallback(
    (nextValue: string) => {
      setInternalValue(nextValue);
      onValueChange?.(nextValue);
    },
    [onValueChange],
  );

  const motionContext = React.useMemo<TabsMotionContextValue>(
    () => ({ value: currentValue, listId }),
    [currentValue, listId],
  );

  return (
    <TabsMotionContext.Provider value={motionContext}>
      <TabsPrimitive.Root
        data-slot="tabs"
        className={cn("flex flex-col gap-2", className)}
        value={value}
        defaultValue={defaultValue}
        onValueChange={handleValueChange}
        {...props}
      />
    </TabsMotionContext.Provider>
  );
}

function TabsList({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List>) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      className={cn(
        "bg-card text-muted-foreground border-border inline-flex w-fit items-center justify-center rounded-lg border p-1 shadow-(--shadow-xs)",
        className,
      )}
      {...props}
    />
  );
}

interface TabsTriggerProps
  extends React.ComponentProps<typeof TabsPrimitive.Trigger> {
  /**
   * Sliding active-pill animation (default `true`). The app layer's
   * `@design-system/molecules/Tabs` shim feeds this from
   * `isMotionEnabled()`; pass `false` for a static active background.
   */
  readonly animated?: boolean;
}

const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  TabsTriggerProps
>(function TabsTrigger(
  { className, value, animated = true, asChild, children, ...props },
  ref,
) {
  const motionContext = React.useContext(TabsMotionContext);
  const reduceMotion = useReducedMotion();
  // `asChild` clones a single child via Radix Slot, so the pill sibling
  // cannot be inserted; slotted triggers keep the static active background.
  const pillEnabled = animated && !asChild;
  const showPill = pillEnabled && motionContext?.value === value;

  return (
    <TabsPrimitive.Trigger
      ref={ref}
      data-slot="tabs-trigger"
      data-field-focus=""
      value={value}
      asChild={asChild}
      className={cn(
        "text-muted-foreground hover:text-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:hover:text-primary-foreground focus-visible:border-ring focus-visible:ring-ring/50 inline-flex items-center justify-center rounded-md px-3 py-1.5 text-sm font-medium whitespace-nowrap outline-hidden transition-all focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 data-[state=active]:shadow-xs [&_svg]:shrink-0",
        pillEnabled && "relative isolate data-[state=active]:bg-transparent",
        className,
      )}
      {...props}>
      {asChild ? (
        children
      ) : (
        <>
          {showPill && (
            <motion.span
              layoutId={`fd-tabs-pill-${motionContext.listId}`}
              className="bg-primary absolute inset-0 -z-10 rounded-md"
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : {
                      duration: 0.2,
                      // easeOutExpo — mirrors MOTION_EASE.out in @platform/motion
                      // (the DS package cannot import the app alias).
                      ease: [0.16, 1, 0.3, 1],
                    }
              }
            />
          )}
          {children}
        </>
      )}
    </TabsPrimitive.Trigger>
  );
});
TabsTrigger.displayName = "TabsTrigger";

function TabsContent({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn("flex-1 outline-hidden", className)}
      {...props}
    />
  );
}

export { Tabs, TabsContent, TabsList, TabsTrigger };

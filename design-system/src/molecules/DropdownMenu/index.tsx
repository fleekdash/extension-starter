/**
 * DropdownMenu Component - V2.2
 *
 * Dropdown menu with items, labels, and separators.
 * Migrated from V2 with all features preserved.
 *
 * @version 2.2.0
 */
"use client";

import { Icon } from "../../atoms/Icon";
import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";
import * as React from "react";

import { OVERLAY_CONTENT_Z_ABOVE_DRAWER } from "../../internal";
import { cn } from "../../internal";

type PointerDownEvent = Parameters<
  NonNullable<DropdownMenuPrimitive.DropdownMenuContentProps["onPointerDown"]>
>[0];
type PointerDownOutsideEvent = Parameters<
  NonNullable<
    DropdownMenuPrimitive.DropdownMenuContentProps["onPointerDownOutside"]
  >
>[0];

/**
 * Shared close-on-leave surface handlers - the same pattern the DS Popover
 * uses (`closeOnMouseLeave` + `closeDelay`). Only Content and SubContent
 * participate: Radix opens menus with `modal={true}`, which sets
 * `pointer-events: none` on the rest of the document - the trigger loses
 * hit-testing the moment the menu opens, so a leave handler on it fires
 * instantly and would close the menu right after the click. Any pointer
 * position outside the layer eventually schedules the close anyway.
 */
const DropdownMenuHoverContext = React.createContext<{
  readonly hasCloseDelay: boolean;
  readonly mouseEnteredSurface: () => void;
  readonly mouseLeftSurface: () => void;
  /** True while a pointer-leave close is in flight; suppresses trigger focus restore. */
  readonly closedByPointerLeaveRef: React.MutableRefObject<boolean>;
}>({
  hasCloseDelay: false,
  mouseEnteredSurface: () => {},
  mouseLeftSurface: () => {},
  closedByPointerLeaveRef: { current: false },
});

const NOOP_SURFACE_HANDLER = () => {};

type DropdownMenuProps = React.ComponentProps<
  typeof DropdownMenuPrimitive.Root
> & {
  /** Close the menu shortly after the pointer leaves trigger + content. */
  readonly closeOnMouseLeave?: boolean;
  /** Grace period before closing - lets the pointer cross portal gaps. */
  readonly closeDelay?: number;
};

function DropdownMenu({
  closeOnMouseLeave = false,
  closeDelay = 200,
  ...props
}: Readonly<DropdownMenuProps>) {
  const [internalOpen, setInternalOpen] = React.useState(
    props.open ?? props.defaultOpen ?? false,
  );
  const closeTimeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );
  const closedByPointerLeaveRef = React.useRef<boolean>(false);

  const cancelClose = React.useCallback(() => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  }, []);

  React.useEffect(() => {
    if (props.open !== undefined) {
      cancelClose();
      setInternalOpen(props.open);
    }
  }, [props.open, cancelClose]);

  React.useEffect(() => cancelClose, [cancelClose]);

  const handleOpenChange = React.useCallback(
    (open: boolean) => {
      // Any open-state transition supersedes a pending pointer-leave close.
      cancelClose();
      // A winning open transition also clears the flag: a consumer that
      // vetoes the close must not leak pointer-leave suppression into the
      // next (possibly keyboard-driven) close.
      if (open) closedByPointerLeaveRef.current = false;
      setInternalOpen(open);
      props.onOpenChange?.(open);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [props.onOpenChange, cancelClose],
  );

  const scheduleClose = React.useCallback(() => {
    cancelClose();
    closeTimeoutRef.current = setTimeout(() => {
      closeTimeoutRef.current = null;
      closedByPointerLeaveRef.current = true;
      handleOpenChange(false);
    }, closeDelay);
  }, [closeDelay, handleOpenChange, cancelClose]);

  const contextValue = React.useMemo(
    () => ({
      hasCloseDelay: closeOnMouseLeave,
      mouseEnteredSurface: closeOnMouseLeave
        ? cancelClose
        : NOOP_SURFACE_HANDLER,
      mouseLeftSurface: closeOnMouseLeave
        ? scheduleClose
        : NOOP_SURFACE_HANDLER,
      closedByPointerLeaveRef,
    }),
    [closeOnMouseLeave, cancelClose, scheduleClose],
  );

  return (
    <DropdownMenuHoverContext.Provider value={contextValue}>
      <DropdownMenuPrimitive.Root
        data-slot="dropdown-menu"
        {...props}
        open={props.open ?? internalOpen}
        onOpenChange={handleOpenChange}
      />
    </DropdownMenuHoverContext.Provider>
  );
}

function DropdownMenuPortal({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Portal>) {
  return (
    <DropdownMenuPrimitive.Portal data-slot="dropdown-menu-portal" {...props} />
  );
}

const DropdownMenuTrigger = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Trigger>
>(function DropdownMenuTrigger({ ...props }, ref) {
  return (
    <DropdownMenuPrimitive.Trigger
      ref={ref}
      data-slot="dropdown-menu-trigger"
      {...props}
    />
  );
});
DropdownMenuTrigger.displayName = "DropdownMenuTrigger";

function DropdownMenuContent({
  className,
  sideOffset = 4,
  onPointerDown,
  onPointerDownOutside,
  onCloseAutoFocus,
  onMouseEnter,
  onMouseLeave,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Content>) {
  const isCloseFromMouse = React.useRef<boolean>(false);
  const {
    hasCloseDelay,
    mouseEnteredSurface,
    mouseLeftSurface,
    closedByPointerLeaveRef,
  } = React.useContext(DropdownMenuHoverContext);

  const handlePointerDown = React.useCallback(
    (e: PointerDownEvent) => {
      isCloseFromMouse.current = true;
      onPointerDown?.(e);
    },
    [onPointerDown],
  );

  const handlePointerDownOutside = React.useCallback(
    (e: PointerDownOutsideEvent) => {
      isCloseFromMouse.current = true;
      onPointerDownOutside?.(e);
    },
    [onPointerDownOutside],
  );

  const handleCloseAutoFocus = React.useCallback(
    (e: Event) => {
      // Consume the flag BEFORE the consumer handler: a preventDefault
      // there must not leak a stale pointer-leave close into the next
      // close's suppression logic.
      const closedByPointerLeave = closedByPointerLeaveRef.current;
      closedByPointerLeaveRef.current = false;
      // Compose, don't replace: a consumer's handler runs first; when it
      // prevents the default the internal suppression rules are done too.
      onCloseAutoFocus?.(e);
      if (e.defaultPrevented) {
        return;
      }

      if (closedByPointerLeave) {
        // Closed by pointer leaving the surface — focus must not jump back
        // to the trigger.
        e.preventDefault();
        return;
      }

      if (!isCloseFromMouse.current) {
        return;
      }

      e.preventDefault();
      isCloseFromMouse.current = false;
    },
    [onCloseAutoFocus, closedByPointerLeaveRef],
  );

  return (
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.Content
        data-slot="dropdown-menu-content"
        sideOffset={sideOffset}
        className={cn(
          "bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=top]:slide-in-from-bottom-2 min-w-40 overflow-hidden rounded-lg border p-2 shadow-xl",
          OVERLAY_CONTENT_Z_ABOVE_DRAWER,
          className,
        )}
        onPointerDown={handlePointerDown}
        onPointerDownOutside={handlePointerDownOutside}
        onCloseAutoFocus={handleCloseAutoFocus}
        {...props}
        onMouseEnter={
          hasCloseDelay
            ? (e) => {
                onMouseEnter?.(e);
                mouseEnteredSurface();
              }
            : onMouseEnter
        }
        onMouseLeave={
          hasCloseDelay
            ? (e) => {
                onMouseLeave?.(e);
                mouseLeftSurface();
              }
            : onMouseLeave
        }
      />
    </DropdownMenuPrimitive.Portal>
  );
}

function DropdownMenuGroup({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Group>) {
  return (
    <DropdownMenuPrimitive.Group data-slot="dropdown-menu-group" {...props} />
  );
}

function DropdownMenuItem({
  className,
  inset,
  variant = "default",
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Item> & {
  inset?: boolean;
  variant?: "default" | "destructive";
}) {
  return (
    <DropdownMenuPrimitive.Item
      data-slot="dropdown-menu-item"
      data-inset={inset}
      data-variant={variant}
      className={cn(
        "focus:bg-muted focus:text-card-foreground data-[variant=destructive]:text-destructive-foreground data-[variant=destructive]:focus:bg-destructive/10 dark:data-[variant=destructive]:focus:bg-destructive/40 data-[variant=destructive]:focus:text-destructive-foreground data-[variant=destructive]:*:[svg]:text-destructive-foreground! relative flex items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none focus:font-medium data-disabled:pointer-events-none data-disabled:opacity-50 data-inset:ps-8 [&_svg]:pointer-events-none [&_svg]:shrink-0",
        className,
      )}
      {...props}
    />
  );
}

function DropdownMenuCheckboxItem({
  className,
  children,
  checked,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.CheckboxItem>) {
  return (
    <DropdownMenuPrimitive.CheckboxItem
      data-slot="dropdown-menu-checkbox-item"
      className={cn(
        "focus:bg-accent focus:text-accent-foreground relative flex items-center gap-2 rounded-xs py-1.5 ps-8 pe-2 text-sm outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
        className,
      )}
      checked={checked}
      {...props}>
      <span className="pointer-events-none absolute start-2 flex size-3.5 items-center justify-center">
        <DropdownMenuPrimitive.ItemIndicator>
          <Icon name="check" className="size-2 fill-current" />
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.CheckboxItem>
  );
}

function DropdownMenuRadioGroup({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.RadioGroup>) {
  return (
    <DropdownMenuPrimitive.RadioGroup
      data-slot="dropdown-menu-radio-group"
      {...props}
    />
  );
}

function DropdownMenuRadioItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.RadioItem>) {
  return (
    <DropdownMenuPrimitive.RadioItem
      data-slot="dropdown-menu-radio-item"
      className={cn(
        "focus:bg-accent focus:text-accent-foreground relative flex items-center gap-2 rounded-xs py-1.5 ps-8 pe-2 text-sm outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
        className,
      )}
      {...props}>
      <span className="pointer-events-none absolute start-2 flex size-3.5 items-center justify-center">
        <DropdownMenuPrimitive.ItemIndicator>
          <Icon name="circle" className="size-2 fill-current" />
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.RadioItem>
  );
}

function DropdownMenuLabel({
  className,
  inset,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Label> & {
  inset?: boolean;
}) {
  return (
    <DropdownMenuPrimitive.Label
      data-slot="dropdown-menu-label"
      data-inset={inset}
      className={cn(
        "text-muted-foreground px-2 py-1.5 text-xs font-medium data-inset:ps-8",
        className,
      )}
      {...props}
    />
  );
}

function DropdownMenuSeparator({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Separator>) {
  return (
    <DropdownMenuPrimitive.Separator
      data-slot="dropdown-menu-separator"
      className={cn("bg-border -mx-1 my-1 h-px", className)}
      {...props}
    />
  );
}

function DropdownMenuShortcut({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <kbd
      data-slot="dropdown-menu-shortcut"
      className={cn(
        "bg-background text-muted-foreground/70 ms-auto -me-1 inline-flex h-5 max-h-full items-center rounded-sm border px-1 font-[inherit] text-[0.625rem] font-medium",
        className,
      )}
      {...props}
    />
  );
}

function DropdownMenuSub({
  ...props
}: Readonly<React.ComponentProps<typeof DropdownMenuPrimitive.Sub>>) {
  return <DropdownMenuPrimitive.Sub data-slot="dropdown-menu-sub" {...props} />;
}

function DropdownMenuSubTrigger({
  className,
  inset,
  children,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.SubTrigger> & {
  inset?: boolean;
}) {
  return (
    <DropdownMenuPrimitive.SubTrigger
      data-slot="dropdown-menu-sub-trigger"
      data-inset={inset}
      className={cn(
        "focus:bg-muted focus:text-card-foreground data-[state=open]:bg-muted data-[state=open]:text-card-foreground relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none focus:font-medium data-disabled:pointer-events-none data-disabled:opacity-50 data-inset:ps-8 [&_svg]:pointer-events-none [&_svg]:shrink-0",
        className,
      )}
      {...props}>
      {children}
      <Icon
        name="chevronRight"
        className="ms-auto size-4 shrink-0 opacity-70 rtl:-scale-x-100"
      />
    </DropdownMenuPrimitive.SubTrigger>
  );
}

function DropdownMenuSubContent({
  className,
  onMouseEnter,
  onMouseLeave,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.SubContent>) {
  const { hasCloseDelay, mouseEnteredSurface, mouseLeftSurface } =
    React.useContext(DropdownMenuHoverContext);
  return (
    <DropdownMenuPrimitive.SubContent
      data-slot="dropdown-menu-sub-content"
      className={cn(
        "bg-card text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 min-w-40 overflow-hidden rounded-md border p-1 shadow-lg",
        OVERLAY_CONTENT_Z_ABOVE_DRAWER,
        className,
      )}
      {...props}
      onMouseEnter={
        hasCloseDelay
          ? (e) => {
              onMouseEnter?.(e);
              mouseEnteredSurface();
            }
          : onMouseEnter
      }
      onMouseLeave={
        hasCloseDelay
          ? (e) => {
              onMouseLeave?.(e);
              mouseLeftSurface();
            }
          : onMouseLeave
      }
    />
  );
}

export {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
};

import type * as React from "react";

export interface SearchablePopoverItem {
  readonly id: string;
  readonly label: string;
  readonly icon?: string;
  readonly onClick: () => void;
  readonly disabled?: boolean;
  readonly className?: string;
  /** Selected marker for multi-select usage (renders a check). */
  readonly checked?: boolean;
  /** Additional metadata for custom rendering */
  readonly metadata?: Record<string, unknown>;
}

export interface SearchablePopoverProps {
  /** Trigger element */
  readonly trigger: React.ReactNode;
  /** Array of items to display */
  readonly items: SearchablePopoverItem[];
  /** Placeholder for search input */
  readonly searchPlaceholder?: string;
  /** Max height for the content area */
  readonly maxHeight?: string;
  /** Width of the popover */
  readonly width?: string;
  /** Match popover width to trigger width */
  readonly matchTriggerWidth?: boolean;
  /** Alignment of the popover */
  readonly align?: "start" | "center" | "end";
  /** Side of the trigger to show popover */
  readonly side?: "top" | "right" | "bottom" | "left";
  /** Enable close on mouse leave */
  readonly closeOnMouseLeave?: boolean;
  /** Delay before closing on mouse leave */
  readonly closeDelay?: number;
  /** Open state controlled externally */
  readonly open?: boolean;
  /** Callback when open state changes */
  readonly onOpenChange?: (open: boolean) => void;
  /** Custom filter function */
  readonly filterFn?: (item: SearchablePopoverItem, query: string) => boolean;
  /** Callback when search query changes (for external filtering/API). When set, local item filtering is skipped. */
  readonly onSearch?: (query: string) => void;
  /** Message to show when no items match search */
  readonly emptyMessage?: string;
  /** Optional description under empty message */
  readonly emptyDescription?: string;
  /** Icon shown in empty state */
  readonly emptyIcon?: string;
  /** Show search input */
  readonly showSearch?: boolean;
  /** Custom class for the popover content */
  readonly contentClassName?: string;
  /** Custom class for the items container */
  readonly itemsClassName?: string;
  /** Custom render function for items */
  readonly renderItem?: (
    item: SearchablePopoverItem,
    index: number,
  ) => React.ReactNode;
  /** Keep the popover open after an item is selected (multi-select pickers). */
  readonly closeOnSelect?: boolean;
  /** Enable list virtualization for large datasets */
  readonly enableVirtualization?: boolean;
  /** Loading state for async item sources */
  readonly isLoading?: boolean;
  /** Number of loading skeleton rows */
  readonly loadingRows?: number;
  /** Minimum item count before virtualization kicks in */
  readonly virtualizationThreshold?: number;
  /** Estimated row height for virtualization */
  readonly virtualItemHeight?: number;
  /** Overscan rows for virtualization */
  readonly virtualOverscan?: number;
}

/** Item count above which the list uses a scroll container capped at maxHeight. */
export const SCROLL_LIST_ITEM_THRESHOLD = 8;

/** Stable keys for skeleton rows (Sonar: avoid array index as key). */
export const LOADING_SKELETON_KEYS = [
  "searchable-popover-skel-1",
  "searchable-popover-skel-2",
  "searchable-popover-skel-3",
  "searchable-popover-skel-4",
  "searchable-popover-skel-5",
  "searchable-popover-skel-6",
  "searchable-popover-skel-7",
  "searchable-popover-skel-8",
  "searchable-popover-skel-9",
  "searchable-popover-skel-10",
  "searchable-popover-skel-11",
  "searchable-popover-skel-12",
] as const;

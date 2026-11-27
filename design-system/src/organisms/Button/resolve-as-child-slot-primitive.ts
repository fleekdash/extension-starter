import {
  Children,
  Fragment,
  isValidElement,
  type ReactElement,
  type ReactNode,
} from "react";

export interface AsChildSlotPrimitive {
  readonly element: ReactElement<{ children?: ReactNode }>;
  /** Original `element.props.children` — used for label / snapshot text instead of the wrapper element. */
  readonly labelSource: ReactNode;
}

function isSlotPrimitiveElement(
  element: ReactElement,
): element is ReactElement<{ children?: ReactNode }> {
  if (typeof element.type === "string") {
    return element.type === "a" || element.type === "button";
  }
  return element.type !== Fragment;
}

/**
 * When `Button` uses `asChild` with a single element, Radix `Slot` must merge onto
 * that element (not an inner layout `<span>`), otherwise size/padding classes apply to the wrong node.
 * Composite children are supported on the standard `asChild` contract: the child must forward
 * props/ref to its interactive element (e.g. TanStack `Link`).
 */
export function tryResolveAsChildSlotPrimitive(
  children: ReactNode,
): AsChildSlotPrimitive | null {
  const items = Children.toArray(children);
  if (items.length !== 1) {
    return null;
  }
  const only = items[0];
  if (!isValidElement(only) || !isSlotPrimitiveElement(only)) {
    return null;
  }
  return { element: only, labelSource: only.props.children };
}

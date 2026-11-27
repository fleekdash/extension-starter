/**
 * Reads `data-theme` from the document root.
 *
 * Pure DOM helper — lives in platform so design-system Button code never imports
 * `theme-dom` (which Rollup may co-locate with domain-posts and create TDZ cycles).
 */
export function readRootDataThemeAttribute(
  root: HTMLElement | null = null,
): string | null {
  const el =
    root ?? (typeof document !== "undefined" ? document.documentElement : null);
  const attr = el?.attributes.getNamedItem("data-theme");
  return attr?.value ?? null;
}

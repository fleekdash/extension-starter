/**
 * Interactive surface states — the standard for card-shaped interactive
 * surfaces (settings rows, list rows, picker cards).
 *
 * The contract, matching SettingsFeatureToggleCard:
 *
 * - The border is constant (`border-border`). Hover and selected/on states
 *   never restyle it — feedback rides on the surface fill alone.
 * - Hover: muted surface tint (`bg-muted/30`, the ~6% list-row wash).
 * - On/selected: accent fill (`bg-primary/3`). For cards without a switch
 *   this doubles as the selected state.
 *
 * Out of scope (different axes, keep their own treatments): keyboard focus
 * (`FIELD_FOCUS_*`), drag-over/drop-target highlights, and semantic status
 * (running, failed, destructive).
 */
export const INTERACTIVE_SURFACE_HOVER_CLASS = "hover:bg-muted/30";

export const INTERACTIVE_SURFACE_ACTIVE_CLASS = "bg-primary/3";

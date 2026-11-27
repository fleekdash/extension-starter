/**
 * Active icon library — synced from IconSystemProvider (app-components chunk)
 * and FleekUiProvider (vendor-cn chunk).
 * Lives in internal/ so the vendor-cn provider can set it without a static
 * edge into vendor-iconify (atoms/Icon), which would re-create the
 * platform-core → vendor-cn → vendor-iconify → platform-core TDZ cycle.
 */
import type { IconLibrary } from "./types";

type Listener = () => void;

let iconLibrary: IconLibrary = "lucide";
const listeners = new Set<Listener>();

export function setIconLibrary(library: IconLibrary): void {
  if (iconLibrary === library) {
    return;
  }
  iconLibrary = library;
  for (const listener of listeners) {
    listener();
  }
}

export function getIconLibrary(): IconLibrary {
  return iconLibrary;
}

export function subscribeIconLibrary(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

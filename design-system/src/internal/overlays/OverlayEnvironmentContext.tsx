import { createContext, useContext, useMemo } from "react";

export interface OverlayEnvironmentValue {
  containerId?: string;
  /**
   * DOM node inside the overlay subtree (but outside its overflow-hidden
   * regions) that overlay-portaled content may mount into. Lets tooltips
   * escape clipping without leaving the overlay's unmount lifecycle —
   * portaling to document.body here caused React removeChild errors.
   */
  portalContainer?: HTMLElement | null;
}

const OverlayEnvironmentContext = createContext<OverlayEnvironmentValue>({});

export interface OverlayEnvironmentProviderProps {
  readonly containerId?: string;
  readonly portalContainer?: HTMLElement | null;
  readonly children: React.ReactNode;
}

export function OverlayEnvironmentProvider({
  containerId,
  portalContainer,
  children,
}: OverlayEnvironmentProviderProps) {
  const value = useMemo(
    () => ({
      containerId: containerId?.trim() || undefined,
      portalContainer: portalContainer ?? undefined,
    }),
    [containerId, portalContainer],
  );

  return (
    <OverlayEnvironmentContext.Provider value={value}>
      {children}
    </OverlayEnvironmentContext.Provider>
  );
}

export function useOverlayEnvironment(): OverlayEnvironmentValue {
  return useContext(OverlayEnvironmentContext);
}

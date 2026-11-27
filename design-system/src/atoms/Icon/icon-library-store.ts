/**
 * Active icon library — synced from IconSystemProvider (app-components chunk).
 * Keeps vendor-iconify from importing theme-config-context (platform-core TDZ).
 *
 * The implementation lives in internal/icon-library-store so vendor-cn
 * (FleekUiProvider) can write to it without a static edge into this chunk.
 */
export {
  getIconLibrary,
  setIconLibrary,
  subscribeIconLibrary,
} from "../../internal/icon-library-store";

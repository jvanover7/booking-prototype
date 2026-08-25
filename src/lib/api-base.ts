// API origin resolution.
//
// On the web the app is served from the same origin as its API routes, so
// requests stay relative and nothing changes. Inside the Capacitor iOS shell
// the app is served from capacitor://localhost, so requests have to be
// absolute or they resolve against the local bundle and 404.
//
// NEXT_PUBLIC_API_BASE_URL is only set for mobile builds (see
// scripts/build-mobile.sh). Leave it unset everywhere else.

const RAW_BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";

/** Origin that serves the ISN proxy routes. Empty string on web (relative). */
export const API_BASE = RAW_BASE.replace(/\/$/, "");

/** Build a URL for an internal API route. Pass a leading-slash path. */
export function apiUrl(path: string): string {
  return `${API_BASE}${path}`;
}

/** True when running inside the native iOS shell rather than a browser. */
export function isNativeShell(): boolean {
  if (typeof window === "undefined") return false;
  return Boolean(
    (window as { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor
      ?.isNativePlatform?.()
  );
}

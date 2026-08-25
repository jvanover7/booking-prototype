"use client";

// Native shell capabilities.
//
// Every export here is safe to call from the web build: each one checks for
// the native platform first and resolves to a no-op (or a graceful fallback)
// in a browser. Plugin modules are imported dynamically so the web bundle
// never evaluates native bridge code on load.

import type { PluginListenerHandle } from "@capacitor/core";

export function isNative(): boolean {
  if (typeof window === "undefined") return false;
  const cap = (window as { Capacitor?: { isNativePlatform?: () => boolean } })
    .Capacitor;
  return Boolean(cap?.isNativePlatform?.());
}

/* ── Haptics ─────────────────────────────────────────────────────── */

type HapticStyle = "light" | "medium" | "success" | "warning";

/** Fire a haptic tap. Silently does nothing on the web. */
export async function haptic(style: HapticStyle = "light"): Promise<void> {
  if (!isNative()) return;
  try {
    const { Haptics, ImpactStyle, NotificationType } = await import(
      "@capacitor/haptics"
    );
    if (style === "success") {
      await Haptics.notification({ type: NotificationType.Success });
    } else if (style === "warning") {
      await Haptics.notification({ type: NotificationType.Warning });
    } else {
      await Haptics.impact({
        style: style === "medium" ? ImpactStyle.Medium : ImpactStyle.Light,
      });
    }
  } catch {
    // Haptics are non-essential; never let them break a booking step.
  }
}

/* ── Geolocation ─────────────────────────────────────────────────── */

export interface Coords {
  latitude: number;
  longitude: number;
}

export type LocationOutcome =
  | { status: "ok"; coords: Coords }
  | { status: "denied" }
  | { status: "unavailable" };

/**
 * Ask iOS for the device's current position. Used to prefill the property
 * address so a customer standing at the house doesn't have to type it.
 */
export async function getCurrentPosition(): Promise<LocationOutcome> {
  if (!isNative()) return { status: "unavailable" };
  try {
    const { Geolocation } = await import("@capacitor/geolocation");

    const permission = await Geolocation.checkPermissions();
    let granted = permission.location === "granted";
    if (!granted && permission.location !== "denied") {
      const requested = await Geolocation.requestPermissions({
        permissions: ["location"],
      });
      granted = requested.location === "granted";
    }
    if (!granted) return { status: "denied" };

    const position = await Geolocation.getCurrentPosition({
      enableHighAccuracy: true,
      timeout: 10_000,
    });
    return {
      status: "ok",
      coords: {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      },
    };
  } catch {
    return { status: "unavailable" };
  }
}

/* ── Share ───────────────────────────────────────────────────────── */

/**
 * Open the iOS share sheet. Falls back to the Web Share API in a browser,
 * and resolves false when neither is available so callers can hide the UI.
 */
export async function shareText(options: {
  title: string;
  text: string;
  url?: string;
}): Promise<boolean> {
  if (isNative()) {
    try {
      const { Share } = await import("@capacitor/share");
      await Share.share({
        title: options.title,
        text: options.text,
        url: options.url,
        dialogTitle: options.title,
      });
      return true;
    } catch {
      return false;
    }
  }

  if (typeof navigator !== "undefined" && navigator.share) {
    try {
      await navigator.share(options);
      return true;
    } catch {
      return false;
    }
  }
  return false;
}

/** True when a share affordance is worth rendering at all. */
export function canShare(): boolean {
  if (isNative()) return true;
  return typeof navigator !== "undefined" && Boolean(navigator.share);
}

/* ── Push notifications ──────────────────────────────────────────── */

/**
 * Register for APNs and hand the token to the server so inspection
 * reminders and report-ready alerts can be delivered.
 *
 * Returns the device token, or null if the customer declined.
 */
export async function registerForPush(
  onToken: (token: string) => void
): Promise<PluginListenerHandle[]> {
  if (!isNative()) return [];
  const handles: PluginListenerHandle[] = [];
  try {
    const { PushNotifications } = await import("@capacitor/push-notifications");

    const permission = await PushNotifications.checkPermissions();
    let granted = permission.receive === "granted";
    if (!granted && permission.receive === "prompt") {
      const requested = await PushNotifications.requestPermissions();
      granted = requested.receive === "granted";
    }
    if (!granted) return [];

    handles.push(
      await PushNotifications.addListener("registration", (token) => {
        onToken(token.value);
      })
    );
    handles.push(
      await PushNotifications.addListener("registrationError", () => {
        // Nothing actionable client-side; the customer still gets email/SMS.
      })
    );

    await PushNotifications.register();
  } catch {
    // Push is an enhancement, not a requirement for booking.
  }
  return handles;
}

/* ── Shell chrome ────────────────────────────────────────────────── */

/** Configure status bar and dismiss the launch splash. */
export async function initShellChrome(): Promise<void> {
  if (!isNative()) return;
  try {
    const { StatusBar, Style } = await import("@capacitor/status-bar");
    await StatusBar.setStyle({ style: Style.Light });
  } catch {
    // Not fatal.
  }
  try {
    const { SplashScreen } = await import("@capacitor/splash-screen");
    await SplashScreen.hide();
  } catch {
    // Not fatal.
  }
}

/** Open an external URL in an in-app Safari view rather than leaving the app. */
export async function openExternal(url: string): Promise<void> {
  if (!isNative()) {
    if (typeof window !== "undefined") window.open(url, "_blank", "noopener");
    return;
  }
  try {
    const { Browser } = await import("@capacitor/browser");
    await Browser.open({ url, presentationStyle: "popover" });
  } catch {
    if (typeof window !== "undefined") window.open(url, "_blank", "noopener");
  }
}

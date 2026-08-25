"use client";

import { useEffect } from "react";
import { apiUrl } from "@/lib/api-base";
import { initShellChrome, isNative, registerForPush } from "@/lib/native";

/**
 * Boots native-only shell behaviour: status bar styling, splash dismissal,
 * and push registration for inspection reminders.
 *
 * Renders nothing and does nothing at all in a browser.
 */
export function NativeShell() {
  useEffect(() => {
    if (!isNative()) return;

    let cancelled = false;
    const handles: { remove: () => Promise<void> }[] = [];

    void initShellChrome();

    void registerForPush((token) => {
      if (cancelled) return;
      void fetch(apiUrl("/api/push/register"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, platform: "ios" }),
      }).catch(() => {
        // Reminders are a convenience; booking still works without them.
      });
    }).then((registered) => {
      if (cancelled) {
        void Promise.all(registered.map((h) => h.remove()));
        return;
      }
      handles.push(...registered);
    });

    return () => {
      cancelled = true;
      void Promise.all(handles.map((h) => h.remove()));
    };
  }, []);

  return null;
}

import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.greenworksinspections.booking",
  appName: "GreenWorks Inspections",
  // Static export produced by scripts/build-mobile.sh
  webDir: "out",
  ios: {
    contentInset: "always",
    backgroundColor: "#fdfcfa",
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1200,
      backgroundColor: "#fdfcfa",
      showSpinner: false,
    },
    PushNotifications: {
      presentationOptions: ["badge", "sound", "alert"],
    },
  },
};

export default config;

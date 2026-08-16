import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "app.leanmindset.labs",
  appName: "Lean Mindset",
  webDir: "native-shell",
  server: {
    url: "https://leanmindset-v2.vercel.app",
    cleartext: false,
    allowNavigation: [
      "leanmindset-v2.vercel.app",
      "leanmindset.app",
      "*.leanmindset.app",
      "*.vercel.app",
    ],
  },
  ios: {
    contentInset: "automatic",
    preferredContentMode: "mobile",
    scheme: "Lean Mindset",
  },
  plugins: {
    SplashScreen: {
      launchAutoHide: true,
      backgroundColor: "#00101D",
      showSpinner: false,
    },
    StatusBar: {
      style: "DARK",
      backgroundColor: "#00101D",
    },
  },
};

export default config;

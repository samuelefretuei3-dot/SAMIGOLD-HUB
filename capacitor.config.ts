import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.samigold.hub',
  appName: 'SAMIGOLD EDUCATIONAL HUB',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1500,
      backgroundColor: '#060913',
      showSpinner: false,
    },
  },
};

export default config;

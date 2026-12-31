import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'br.com.hsi.calendariocristao',
  appName: 'Calendário Cristão',
  webDir: 'www',
  plugins: {
    SplashScreen: {
      launchShowDuration: 0,
      backgroundColor: '#ffffff'
    }
  }
};

export default config;

import type { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  appId: 'com.docmax.app',
  appName: 'DocMax',
  webDir: 'dist',
  android: { allowMixedContent: false },
  plugins: {
    CapacitorHttp: { enabled: true },
    SplashScreen: {
      launchShowDuration: 900,
      launchAutoHide: true,
      backgroundColor: '#f3f5f7',
      androidSplashResourceName: 'splash',
      showSpinner: false
    },
    StatusBar: { backgroundColor: '#f3f5f7', style: 'DARK' }
  }
}

export default config

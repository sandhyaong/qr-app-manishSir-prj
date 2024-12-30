import { CapacitorConfig } from '@capacitor/cli';

// const config: CapacitorConfig = {
//   appId: 'com.kannadjanshree.app',
//   appName: 'KannadJanshree',
//   webDir: 'www',
//   server: {
//     cleartext: true
//   }
// };


const config: CapacitorConfig = {
  appId: 'co.kannadajanashree.in',
  appName: 'Phone Tracker',
  webDir: 'www',
 
  plugins: {
    SplashScreen: {
      launchShowDuration: 3000,
      launchAutoHide: true,
      launchFadeOutDuration: 3000,
      backgroundColor: "#9DC827",
      androidSplashResourceName: "splash",
      
      //androidScaleType: "CENTER_CROP",
      showSpinner: true,
      androidSpinnerStyle: "large",
      iosSpinnerStyle: "small",
      spinnerColor: "#999999",
      splashFullScreen: true,
      splashImmersive: true,
      layoutName: "launch_screen",
      useDialog: true
    },
    LocalNotifications: {
      smallIcon: 'ic_stat_icon_config_sample',
      iconColor: '#488AFF',
      sound: 'beep.wav',
    },
  },

  server: {
    cleartext: true
  }
};

export default config;

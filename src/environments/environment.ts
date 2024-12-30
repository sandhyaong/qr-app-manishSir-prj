// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {

  //  firebaseConfig :{
  //   apiKey: "AIzaSyDh2Ej4M9X2QRkvcSikQvWu7TZhtu7ZNmo",
  //   authDomain: "phonetracker-ae2e8.firebaseapp.com",
  //   databaseURL: "https://phonetracker-ae2e8-default-rtdb.firebaseio.com",
  //   projectId: "phonetracker-ae2e8",
  //   storageBucket: "phonetracker-ae2e8.appspot.com",
  //   messagingSenderId: "3214783384",
  //   appId: "1:3214783384:web:befe653e61e75a288d71ed",
  //   measurementId: "G-ZEG7PXMKCS"
  // },


  socialShareOption: [
    {
        title: 'Whatsapp',
        logo: 'assets/socialShare/whatsapp-icon-280x280.png',
        shareType: 'shareViaWhatsApp'
    },
  ],

  production: false,
  AUTH_NAME: 'Phone_tracker',
  APP_NAME: 'Phone tracker',
  websiteUrl:'',
  
   // API_URL: 'http://localhost:3000'
    API_URL: 'https://qrcodeapp.somee.com',
    firebaseConfig : {
      apiKey: "AIzaSyApBbA26KhdCXg3gh1q6pUob-EMcndDkDI",
      authDomain: "qrapp-c02b1.firebaseapp.com",
      projectId: "qrapp-c02b1",
      storageBucket: "qrapp-c02b1.appspot.com",
      messagingSenderId: "47383942810",
      appId: "1:47383942810:web:6d419b6d719a23a368b123",
      measurementId: "G-EDPWKXLPB5"
    }

};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.

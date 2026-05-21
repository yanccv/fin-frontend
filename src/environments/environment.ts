// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false,
  backendApiUrl: 'http://backend.finplusca.local/',
  // backendApiUrl: 'http://backend.fondointeractivodenegocios.com/usuarios/getAsesores/',

  backendPathUtils: 'files/utils/images/',
  platformUrl:  'http://master.finplusca.local/',
  urlWeb: 'http://finplusca.local',
  //keyReCaptcha: '6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI', //Testing Key
  //keyReCaptcha: '6LdLgGAdAAAAAI9y3PvVKM4_8xqMSOUIiCg53feF', // Oficial Key
  paypalClientId: 'AVrgz6rGGmkzODaWVMuAshQ1LtLPmyrzQwAR1N_ACJi_cYc70ksW1t0xmrSiwVsA_VT0ieyH5NcbETIu',
  extImages: ['jpg', 'png', 'gif', 'jpeg'],
  captcha: {
    enable: false,
    key: '6LdPNgwqAAAAAKAT_OgdCO2wvp-jjCoYINQCSP_M',
    //secret: '6LdPNgwqAAAAAE-5T_cGiQ2oIJ6J404tWPh9pBXw'
  },
  images: {
    jobDefault: 'assets/images/perfil-profesional/job.svg'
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

export const environment = {
  production: false,
  // URL del backend Express+Puppeteer (carpeta /server). En emulador Android
  // usa http://10.0.2.2:3000 en vez de localhost.
  informesApiUrl: 'http://localhost:3000',
  auth: {
    email: 'carrodriguez@ikaslea.birt.eus',
    password: 'AmonAmarth',
  },
  firebase : {
    apiKey: "AIzaSyAtEVZZXvSVSeRAqLtFsVs-2945wqe0vFk",
    authDomain: "di-bbdd-7c9ea.firebaseapp.com",
    projectId: "di-bbdd-7c9ea",
    storageBucket: "di-bbdd-7c9ea.firebasestorage.app",
    messagingSenderId: "926531039649",
    appId: "1:926531039649:web:d8de14f414e7a304d11be0"
  }
}
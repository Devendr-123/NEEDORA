
const firebaseConfig = {
  apiKey: "AIzaSyAVMokNyrmLWdQ1QT3zc5e22_IapX_p87E",
  authDomain: "needora-fdd12.firebaseapp.com",
  projectId: "needora-fdd12",
  storageBucket: "needora-fdd12.firebasestorage.app",
  messagingSenderId: "756720002169",
  appId: "1:756720002169:web:57bb04b1b6c5ff3be460a8"
};

firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();

auth.languageCode = "en";

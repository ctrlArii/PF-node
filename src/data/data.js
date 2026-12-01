import 'dotenv/config';
import {getFirestore} from "firebase/firestore";


// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use 
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: process.env.apiKey,
  authDomain: process.env.authDomain,
  projectId: "back-node-440c3",
  storageBucket: process.env.storageBucket,
  messagingSenderId: "671518111697",
  appId: process.env.appId
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

export {db};
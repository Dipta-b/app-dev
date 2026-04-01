import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB1bof_S1Y_FdEvNyvAAmS_anvIOdd6Xzo",
  authDomain: "app-dev-b1104.firebaseapp.com",
  projectId: "app-dev-b1104",
  storageBucket: "app-dev-b1104.firebasestorage.app",
  messagingSenderId: "961955950597",
  appId: "1:961955950597:web:461fb4f8ea8c12df29ec6c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Auth with AsyncStorage persistence
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});

export { app, auth };

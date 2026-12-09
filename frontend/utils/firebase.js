import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider} from "firebase/auth";
 

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "cortex-ai-a331b.firebaseapp.com",
  projectId: "cortex-ai-a331b",
  storageBucket: "cortex-ai-a331b.firebasestorage.app",
  messagingSenderId: "595402234177",
  appId: "1:595402234177:web:73c1133ff072960aea69c0",
  measurementId: "G-2HYJ72G1V5"
};


const app = initializeApp(firebaseConfig)
export const auth=getAuth(app)
export const googleProvider=new GoogleAuthProvider()
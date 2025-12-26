
import { initializeApp } from "firebase/app";
import {createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut} from 'firebase/auth';
import { addDoc, collection, getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD2_H6Z9nC6QjyJbs4lhjrdghdyccVYhnY",
  authDomain: "netflixclone-80800.firebaseapp.com",
  projectId: "netflixclone-80800",
  storageBucket: "netflixclone-80800.firebasestorage.app",
  messagingSenderId: "1085031668029",
  appId: "1:1085031668029:web:f19b03ebd34815c44e8d54"
};


const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const database = getFirestore(app);


//user signup function

const signup = async (name,email,password)=>{
    try {
      const response = await createUserWithEmailAndPassword(auth,email,password);
      const user = response.user;

      await addDoc(collection(database,"user"),{
        uid:user.uid,
        name,
        authProvider:"local",
        email
      })
    } catch (error) {
      console.log(error);
      alert(error);
      
    }
}


//login

const login = async(email,password)=>{
  try {
      await signInWithEmailAndPassword(auth,email,password)
  } catch (error) {
    console.log(error);
    alert(error)
  }
}

//logout
const logout = async()=>{
  await signOut(auth);
}

export {auth,database,login,signup,logout}
import { useEffect, useState } from "react";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import {
  auth,
  getUserInfo,
  read,
  registerNewUser,
  updateUser,
  userExists,
} from "../firebase/firebase";
import { onAuthStateChanged } from "firebase/auth";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import AuthProvider from "../components/authProvider";
import Loading from "../components/loading";
import Navbar from '../components/navbar';
import Footer from "../components/footer";

import "../App.css";
import "../style/mystyles.css";


/*
  Stages:
  0: initiated
  1: loading
  2: login completed
  3: login but no username
  4: not logged
*/
export default function LoginV2() {
  const navigate = useNavigate();
  const [state, setState] = useState(1);

  function handleAuth() {
    const googleProvider = new GoogleAuthProvider();
    const signInWithGoogle = async () => {
      try {
        const res = await signInWithPopup(auth, googleProvider);
        if (res) {
          registerNewUser(res.user);
        }
      } catch (err) {
        console.error(err);
        //alert(err.message);
      }
    };
    signInWithGoogle();
  }

  if (state === 4) {
    return (
     <div className="App"> 
  <Navbar/>
      <div className="loginView">
        <div>
          <h1>Rincón Práctico</h1>
          <h2></h2>
          <button onClick={() => handleAuth()} className="provider">
            Login with Google
          </button>
        </div>
      </div>
        <Footer/>   
     </div>
    );
  }

  return (
    <AuthProvider
      onUserLoggedIn={(user) => {
        navigate("/dashboard");
      }}
      onUserNotLoggedIn={() => {
        setState(4);
      }}
    >
      <Loading />
    </AuthProvider>
  );
}

import { useState, useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { useNavigate, Link } from "react-router-dom";
/* import { useParams, useLocation, Navigate } from "react-router-dom";
import { read, registerNewUser } from "../firebase/firebase";
*/
import { auth, existsUsername, getUserInfo, updateUser, userExists } from "../firebase/firebase";
import Loading from "../components/loading";
import Navbar from '../components/navbar';
import Navbar2 from '../components/navbar2';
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
  5: username exists
  6: username correct
*/
export default function UsernameView() {
  const [currentUser, setCurrentUser] = useState(null);
  const [state, setState] = useState(0);
  let navigate = useNavigate();

  useEffect(() => {
    setState(1);
    onAuthStateChanged(auth, callBackAuthState);
  }, []);

  async function callBackAuthState(user) {
    if (user) {
      const uid = user.uid;
      console.log(user);

      if (userExists(user.uid)) {
        const loggedUser = await getUserInfo(uid);
        setCurrentUser(loggedUser);
        if (!loggedUser.processCompleted) {
          setState(3);
          //alert("Falta un alias");
          console.log("Falta username");
        } else {
          console.log("Ya tiene username", state);
          navigate("/dashboard");
        }
      } else {
        navigate("/login");
      }
    } else {
      navigate("/login");
    }
  }

  function handleInputUsername(e) {
    const tmpUser = currentUser;
    const value = e.target.value;
    tmpUser.username = value;
    setCurrentUser({ ...tmpUser });
  }

  async function handleOnClickContinue() {
    if (currentUser.username !== "") {
      const exists = await existsUsername(currentUser.username);
      if (exists) {
        setState(5);
      } else {
        const tmpUser = currentUser;
        tmpUser.processCompleted = true;
        await updateUser(tmpUser);
        setState(6);
      }
    }
  }

  if (state === 6) {
    return (
      <div className="App"> 
      <Navbar2/>
      <div className="App-header">
        <h1>Enhorabuena! estás en el área privada. ¿Comenzamos YA? Pulsa en continuar</h1>
        <Link to="/dashboard">Continuar</Link>
      </div>
      <Footer/>
      </div>
    );
  }

  if (state === 3) {
    return (
    <div className="App"> 
      <Navbar/>
      <div className="App-header">
        <h1>Bienvenido {currentUser?.displayName}.</h1>
        <h2>Introduzca una alias para continuar.</h2>
        <div>
          <input type="text" onInput={handleInputUsername} className="inputText" />
        </div>
        <div>
          <button onClick={handleOnClickContinue} className="provider">Continue</button>
        </div>
      </div>
      <Footer/>
      </div>
    );
  }

  return <Loading />;
}

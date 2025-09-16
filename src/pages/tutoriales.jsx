import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth, getUserInfo, userExists, fetchLinkData,} from "../firebase/firebase";
import { useNavigate } from "react-router-dom";
import Tutoriales from "../components/tutorial";

export default function Dashboard() {
  const [currentUser, setCurrentUser] = useState(null);
  const [links, setLinks] = useState([]);
  /*const [link, setLink] = useState({}); */

  const navigate = useNavigate();

  useEffect(() => {
    onAuthStateChanged(auth, callBackAuthState);
  }, []);

  async function callBackAuthState(user) {
    if (user) {
      const uid = user.uid;
      console.log(user);

      const exists = await userExists(uid);
      if (exists) {
        const loggedUser = await getUserInfo(uid);
        setCurrentUser(loggedUser);

        if (!loggedUser.username) {
          console.log("Falta username");
          navigate("/login");
        } else {
          console.log("Ya tiene username");
          const asyncLinks = await fetchLinkData(uid);
          setLinks([...asyncLinks]);
        }
      } else {
        navigate("/login");
      }
    } else {
      navigate("/login");
    }
  }
  return (
    <div>
      <Tutoriales/>
    </div>
  );
}

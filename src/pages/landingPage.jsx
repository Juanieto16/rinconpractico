import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from '../components/navbar';
import Footer from "../components/footer";
import logo from '../img/landign.svg';
//import '../style/mystyles.css'; // Ya importado en index.js




function LandingPage() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/home");
    }, 3000); // Redirige después de 3 segundos
    return () => clearTimeout(timer); // Limpia el temporizador para evitar errores
  }, );

  return (
    <div className="App">
      <Navbar />
      <div className="App-header">
        <img src={logo} className="App-logo" alt="landing" />
        <h1>¡Bienvenido a Rincón Práctico!</h1>
        <p>¿Comenzamos a caminar juntos?</p>
      </div>
      <Footer/>          
    </div>
  );
}

export default LandingPage;
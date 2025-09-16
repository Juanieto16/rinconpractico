import Navbar from './components/navbar';
import Footer from './components/footer';
import Carrusel from './components/carrusel';
import './style/mystyles.css';
import './App.css';


const App = () => {
  return (
  <div className="App">
     <Navbar/>
        <div className="App-header">
          
            <h1>RINCÓN PRÁCTICO - INFORMÁTICA EN ACCIÓN</h1>
            <p className="subtexto-banner">
              Guías paso a paso · Programación real · Seguridad digital · Virtualización · Redes y mucho más
             </p>

  <div className="contenedor-banner">
    <ul className="etiquetas">
      <li>&#128736; Prácticas útiles</li>
      <li>&#128187; Código en acción</li>
      <li>&#128272; Seguridad informática</li>
    </ul>
  </div>
      
         <Carrusel/>
        </div>
    <Footer/>  
  </div>
);
};

export default App;


/**************** 
import logo from "./logo.svg";
import "./App.css";
import { Link } from "react-router-dom";

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
        <nav
          style={{
            borderBottom: "solid 1px",
            paddingBottom: "1rem",
          }}
        >
          <Link to="/login">Login</Link> |{" "}
          <Link to="/dashboard">Dashboard</Link>|{" "}
          <Link to="/marcosrivasr">Profile</Link>
        </nav>
      </header>
    </div>
  );
}

export default App;
*///
import Navbar2 from './navbar2';
import Footer from './footer';
import '../style/tutoriales.css';

const Tutoriales = () => {
    return (
<div className="App">
  
  <Navbar2/>

<div className="contenedor2">

    <div className="tarjeta">
      <div className="contenido">
      <h2>Shell Bash</h2>
        <p>Programación de ficheros por lotes.</p>
      </div>
    </div>
    <div className="tarjeta">
      <div className="contenido">
        <h2>Shell Script</h2>
        <p>Programación de Script de linux.</p>
      </div>
    </div>
    <div className="tarjeta">
      <div className="contenido">
        <h2>Python</h2>
        <p>Introducción a Python.</p>
      </div>
    </div>
  </div>
  <Footer/>  
</div>  
    );
}

export default Tutoriales;
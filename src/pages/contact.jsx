import { useState } from 'react';
import Navbar from '../components/navbar';
import Footer from "../components/footer";
//import '../style/mystyles.css';
import '../App.css'

function Contacta() {
  const [formData, setFormData] = useState({
    nombre: '',
    correo: '',
    comentario: ''
  });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('📨 Mensaje enviado correctamente');
    // Falta añadir códiog para el envío a Firebase.
  };

  const handleReset = () => {
    setFormData({
      nombre: '',
      correo: '',
      comentario: ''
    });
  };
  return (
  <div className="App">
    <>
  <Navbar/>
  </>
      <div className="App-header">
       <h1>
        Contacta con Nosotros
       </h1>
    {/*</div>*/}
    <div className="container my-4"> 
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="p-4 bg-dark text-white rounded shadow">
            <h2 className="text-center mb-4"> Formulario de contacto</h2>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="nombre" className="form-label text-start small text-light">Nombre y Apellidos</label>
                <input
                  type="text"
                  className="form-control bg-secondary text-white border-0"
                  id="nombre"
                  placeholder="Antonio García"
                  value={formData.nombre}
                  onChange={handleChange}
                  autoFocus
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="correo" className="form-label">Correo de contacto</label>
                <input
                  type="email"
                  className="form-control bg-secondary text-white border-0"
                  id="correo"
                  placeholder="nombre@ejemplo.com"
                  value={formData.correo}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="comentario" className="form-label">Indíquenos</label>
                <textarea
                  className="form-control bg-secondary text-white border-0"
                  id="comentario"
                  rows="3"
                  placeholder="¿En qué podemos ayudarte?"
                  value={formData.comentario}
                  onChange={handleChange}
                />
              </div>

              <div className="d-grid gap-2 mt-4">
                <button type="submit" className="btn btn-outline-light">Enviar</button>
                <button type="button" className="btn btn-outline-secondary" onClick={handleReset}>Limpiar</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
    </div>
    <Footer/>        
  </div>
);
};

export default Contacta;
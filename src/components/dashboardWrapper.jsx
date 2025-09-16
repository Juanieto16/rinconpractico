import { Nav, Navbar, Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import logo from '../img/logo.png';
import '../style/mystyles.css';
import '../App.css';

export default function dashboardWrapper({ children }) {
  return (
  <div className="App-dashboard2">
  <Navbar bg="dark" variant="dark" expand="lg" className="shadow" fixed="top">
      <Container>
      <Navbar.Brand as={Link} to="/home">
          <img 
            src={logo} 
            alt="Rincón Práctico" 
            height="50"
            className="App-logo_m"

          />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/dashboard">Inicio</Nav.Link>
            <Nav.Link as={Link} to="/security/upform">Subir Documento</Nav.Link>
            <Nav.Link as={Link} to="/tutoriales">Tutoriales</Nav.Link>
            <Nav.Link as={Link} to="/signout">Cerrar Sesión</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    <div className="App-dashboard">
       <div className="main-container">{children}</div>
    </div>
  </div>
  );
}

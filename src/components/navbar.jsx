import { Nav, Navbar, Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import logo from '../img/logo.png';

const Componentenavbar = () => {
  return (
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
            <Nav.Link as={Link} to="/home">Inicio</Nav.Link>
            <Nav.Link as={Link} to="/hardware">Hardware</Nav.Link>
            <Nav.Link as={Link} to="/software">Software</Nav.Link>
            <Nav.Link as={Link} to="/tutoriales">Tutoriales</Nav.Link>
            <Nav.Link as={Link} to="/contact">Contacta</Nav.Link>
            <Nav.Link as={Link} to="/login">Iniciar Sesión</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Componentenavbar;

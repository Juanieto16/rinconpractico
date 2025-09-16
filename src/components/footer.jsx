//import { Navbar, Nav, Container } from "react-bootstrap";
import { Navbar, Nav, Container } from "react-bootstrap"
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <Navbar bg="dark" variant="dark" className="footer" expand="lg">
      <Container className="justify-content-center">
        <Nav className="w-100 d-flex justify-content-between">
          <Nav.Link as={Link} to="/home" className="text-light">
            &copy; 2025 Rincón Práctico. Todos los derechos reservados.
          </Nav.Link>
          <Nav.Link as={Link} to="/legalnotice" className="text-light">
            Aviso Legal
          </Nav.Link>         
          <Nav.Link as={Link} to="/cookiesPolicy" className="text-light">
            Política de Cookies
          </Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
};

export default Footer;
import { Container, Card } from "react-bootstrap";
import Componentenavbar from "../components/navbar";
import Footer from "../components/footer";

const CookiesPolicy = () => {
  return (
    <div className="App">
      <Componentenavbar />
      <Container className="contenedor">
        <Card className="shadow-lg border-0 p-4">
          <Card.Body>
            <h1 className="text-center mb-4">Política de Cookies</h1>
            <p>
              En cumplimiento de la Ley 34/2002, de 11 de julio, de Servicios
              de la Sociedad de la Información y de Comercio Electrónico, así
              como en otras normas de aplicación, se informa a los usuarios del
              sitio web <strong>www.rinconpractico.es</strong> sobre lo
              siguiente:
            </p>
            
            <h2 className="mt-4">Uso de cookies</h2>
            <p>
              Este sitio web utiliza cookies para optimizar la experiencia del
              usuario. Puede consultar más información en nuestra{" "}
              <a href="/cookiesPolicy" className="text-primary">
                Política de Cookies
              </a>.
            </p>
          </Card.Body>
        </Card>
      </Container>
      <Footer />
    </div>
  );
};

export default CookiesPolicy;

import { Container, Card } from "react-bootstrap";
import Componentenavbar from "../components/navbar";
import Footer from "../components/footer";

const AvisoLegal = () => {
  return (
    <div className="App">
      <Componentenavbar />
      <Container className="contenedor">
        <Card className="shadow-lg border-0 p-4">
          <Card.Body>
            <h1 className="text-center mb-4">Aviso Legal</h1>
            <p>
              En cumplimiento de la Ley 34/2002, de 11 de julio, de Servicios
              de la Sociedad de la Información y de Comercio Electrónico, así
              como en otras normas de aplicación, se informa a los usuarios del
              sitio web <strong>www.rinconpractico.es</strong> sobre lo
              siguiente:
            </p>

            <h2 className="mt-4">Finalidad del sitio web</h2>
            <p>
              El sitio de Rincón Práctico proporciona contenidos y servicios
              relacionados con sus actividades: enseñanza, investigación, etc.
              Estos contenidos pueden estar disponibles al público o a miembros
              autorizados de la plataforma.
            </p>

            <h2 className="mt-4">Exención de responsabilidad</h2>
            <ul className="list-group">
              <li className="list-group-item">
                No se asume responsabilidad por contenidos de terceros enlazados
                desde el sitio web.
              </li>
              <li className="list-group-item">
                No se asumen responsabilidades por opiniones de terceros
                publicadas en medios externos.
              </li>
              <li className="list-group-item">
                No se asumen daños derivados de problemas técnicos ajenos al
                control del sitio.
              </li>
            </ul>

            <h2 className="mt-4">Propiedad Intelectual e Industrial</h2>
            <p>
              Todos los contenidos de Rincón Práctico están protegidos por sus
              derechos de propiedad intelectual e industrial. Además, pueden
              estar sujetos a normativas específicas.
            </p>

            <h2 className="mt-4">Datos corporativos de contacto</h2>
            <p>
              Los datos personales tratados estarán protegidos según la
              normativa vigente, garantizando su uso únicamente para fines
              académicos y administrativos.
            </p>

            <h2 className="mt-4">Protección de datos</h2>
            <p>
              Los datos personales serán tratados conforme al Reglamento General
              de Protección de Datos (RGPD) y otras regulaciones aplicables.
            </p>

            <h2 className="mt-4">Uso de cookies</h2>
            <p>
              Este sitio web utiliza cookies para optimizar la experiencia del
              usuario. Puede consultar más información en nuestra{" "}
              <a href="/cookiePolicy" className="text-primary">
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

export default AvisoLegal;

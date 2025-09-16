import { Carousel } from "react-bootstrap";
import "../style/mystyles.css"; 
import img1 from '../imgCarousel/1.jpg';
import img2 from '../imgCarousel/2.jpg';
import img3 from '../imgCarousel/3.jpg';

const Carrusel = () => {
  return (
    <Carousel className="full-screen-carousel" fade controls>
      <Carousel.Item>
        <img className="d-block w-100 full-image" src={img1} alt="" />
      </Carousel.Item>
      <Carousel.Item>
        <img className="d-block w-100 full-image" src={img2} alt="" />
      </Carousel.Item>
      <Carousel.Item>
        <img className="d-block w-100 full-image" src={img3} alt="" />
      </Carousel.Item>
    </Carousel>
  );
};

export default Carrusel;

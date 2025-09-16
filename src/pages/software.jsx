import Navbar from '../components/navbar';
import Footer from "../components/footer";
import Tarjetas from './tarjetas';
import '../style/mystyles.css';
import '../App.css'

const Software = () => {
  return (
  <div className="App">  
  <>
  <Navbar/>
  </>
    <div className="App-header">         
      <h1>
        Sistemas Operativos Monopuesto - Software
      </h1>
     <Tarjetas/>
    </div>   
    <Footer/>        
  </div>
);
};

export default Software;
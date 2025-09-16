import Navbar2 from '../components/navbar2';
import Footer from '../components/footer';
import FormularioDocumentos from '../components/form';
import '../style/mystyles.css';
import '../App.css'

const Form = () => {
  return (
  <div className="App">  
  <>
  <Navbar2/>
  </>
    <div className="App-header">         
      
      <FormularioDocumentos/>
    </div>   
    <Footer/>        
  </div>
);
};

export default Form;
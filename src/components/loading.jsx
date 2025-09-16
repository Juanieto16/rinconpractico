import Navbar from '../components/navbar';
import Footer from "../components/footer";
import "../App.css";
import "../style/mystyles.css";

export default function Loading() {
  return (
          <div className="App"> 
  <Navbar/>
      <div className="loadingView">
        <h1>Loading....</h1>
      </div>
      <Footer/>
      </div>
    );
  
  
  //return <div>Loading</div>;
}

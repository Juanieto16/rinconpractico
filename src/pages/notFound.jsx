import React from "react";
import "../style/mystyles.css";
import '../App.css'
import NotFoundImg from '../img/404.jpg';
import Navbar from '../components/navbar';
import Footer from '../components/footer';

const NotFound = () => {
  return (
   <div className="App">
      <>
  <Navbar/>
  </>
    <div className="App-header">
      <h1 className="not-found-title">Error 404 - Página no encontrada</h1>
      <img src={NotFoundImg} className="not-found-image" alt="Error 404" 
         
      />
      <p className="not-found-text">Lo sentimos, la página que buscas no existe.</p>
    </div>
    <Footer/>        
      </div>  
  );
};

export default NotFound;
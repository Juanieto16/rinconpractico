import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

function CardInfo({ icono, titulo, descripcion, enlace}) {
 const [decodedEmoji, setDecodeEmoji] = useState("");

 useEffect( ()=> {
  const textarea = document.createElement("textarea");
  textarea.innerHTML = icono;
  setDecodeEmoji(textarea.value);
 }, [icono]);
 

  return (
   <div className="col-md-6 col-lg-4">
      <div className="card h-100 shadow-sm text-center bg-light">
        <div className="card-body">
          <div className="display-4 mb-3">
            <p className="card-icon">{decodedEmoji}</p>
          </div>
          <h5 className="card-title">{titulo}</h5>
          <p className="card-text">{descripcion}</p>
         
        
         {/*<a href={enlace} className="btn btn-outline-primary">Ver documento</a> */}
        {/* realizaremsos el enlace con query param*/}
           <Link to={`/pdf?url=${encodeURIComponent(enlace)}`} className="btn btn-outline-primary">Ver Documento
           </Link>
        </div>
      </div>
    </div>
  );
}

export default CardInfo;

import { useEffect, useState } from 'react';
import { db } from '../firebase/firebase'; 
import { collection, query, where, getDocs } from 'firebase/firestore';
import CardInfo from '../components/cardInfo';

function Tarjetas() {
  const [tarjetas, setTarjetas] = useState([]);

  useEffect(() => {
    const obtenerTarjetasPublicas = async () => {
      try {
        const q = query(
          collection(db, 'documentos'),
          where('privacidad', '==', 'Pública')
        );
        const querySnapshot = await getDocs(q);
        const tarjetasArray = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setTarjetas(tarjetasArray);
      } catch (error) {
        console.error('Error al cargar tarjetas:', error);
      }
    };

    obtenerTarjetasPublicas();
  }, []);

  return (
    <div className="container py-5">
      <div className="row g-4 justify-content-center">
        {tarjetas.map((card, index) => (
          <CardInfo
            key={card.id || index}
            icono={card.icono}
            titulo={card.categoria}
            descripcion={card.descripcion}
            enlace={card.urldocumento}
            /*boton={card.boton}*/
          />
        ))}
      </div>
    </div>
  );
}

export default Tarjetas;

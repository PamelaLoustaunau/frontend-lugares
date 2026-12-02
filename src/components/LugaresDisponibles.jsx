import { useState, useEffect } from 'react';

import Lugares from './Lugares.jsx';
import Error from './Error.jsx';
import { ordenarLugaresPorDistancia } from '../ubicacion.js';
import { obtenerLugaresDisponibles } from '../http.js';

export default function LugaresDisponibles({
  alSeleccionarLugar,
  lugaresFavoritos = [],
}) {
  const [estaCargando, setEstaCargando] = useState(false);
  const [lugaresDisponibles, setLugaresDisponibles] = useState([]);
  const [error, setError] = useState();

  useEffect(() => {
    async function cargarLugares() {
      setEstaCargando(true);

      try {
        const lugares = await obtenerLugaresDisponibles();

        navigator.geolocation.getCurrentPosition(
          (posicion) => {
            const lugaresOrdenados = ordenarLugaresPorDistancia(
              lugares,
              posicion.coords.latitude,
              posicion.coords.longitude
            );
            setLugaresDisponibles(lugaresOrdenados);
            setEstaCargando(false);
          },
          () => {
            // Si el usuario rechaza o no está disponible la ubicación, mostramos igual los lugares
            setLugaresDisponibles(lugares);
            setEstaCargando(false);
          }
        );
      } catch (err) {
        setError({
          mensaje:
            err.message ||
            'No se pudieron cargar los lugares, por favor intentá más tarde.',
        });
        setEstaCargando(false);
      }
    }

    cargarLugares();
  }, []);

  if (error) {
    return <Error titulo="¡Ocurrió un error!" mensaje={error.mensaje} />;
  }

  const idsFavoritos = new Set(lugaresFavoritos.map((lugar) => lugar.id));
  const lugaresFiltrados = lugaresDisponibles.filter(
    (lugar) => !idsFavoritos.has(lugar.id)
  );

  return (
    <Lugares
      titulo="Lugares disponibles"
      lugares={lugaresFiltrados}
      estaCargando={estaCargando}
      textoCargando="Cargando información de los lugares..."
      textoVacio="No hay lugares disponibles."
      alSeleccionarLugar={alSeleccionarLugar}
    />
  );
}
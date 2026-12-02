import { useState, useEffect } from 'react';

export default function BarraProgreso({ temporizador }) {
  const [tiempoRestante, setTiempoRestante] = useState(temporizador);

  useEffect(() => {
    const intervalo = setInterval(() => {
      setTiempoRestante((tiempoAnterior) => tiempoAnterior - 10);
    }, 10);

    return () => {
      clearInterval(intervalo);
    };
  }, []);

  return <progress value={tiempoRestante} max={temporizador} />;
}
import { useEffect } from 'react';

import BarraProgreso from './BarraProgreso.jsx';

const TEMPORIZADOR = 3000;

export default function ConfirmacionEliminacion({
  mensaje = '¿Realmente querés quitar este lugar de tus favoritos?',
  confirmarAutomaticamente = true,
  alConfirmar,
  alCancelar,
}) {
  useEffect(() => {
    if (!confirmarAutomaticamente) {
      return;
    }

    const temporizador = setTimeout(() => {
      alConfirmar();
    }, TEMPORIZADOR);

    return () => {
      clearTimeout(temporizador);
    };
  }, [alConfirmar, confirmarAutomaticamente]);

  return (
    <div id="delete-confirmation">
      <h2>¿Estás seguro?</h2>
      <p>{mensaje}</p>
      <div id="confirmation-actions">
        <button type="button" onClick={alCancelar} className="button-text">
          No
        </button>
        <button type="button" onClick={alConfirmar} className="button">
          Sí
        </button>
      </div>
      {confirmarAutomaticamente && <BarraProgreso temporizador={TEMPORIZADOR} />}
    </div>
  );
}
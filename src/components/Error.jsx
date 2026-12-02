export default function Error({ titulo, mensaje, alConfirmar }) {
  return (
    <div className="error">
      <h2>{titulo}</h2>
      <p>{mensaje}</p>
      {alConfirmar && (
        <div id="confirmation-actions">
          <button onClick={alConfirmar} className="button">
            Aceptar
          </button>
        </div>
      )}
    </div>
  );
}
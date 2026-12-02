const URL_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function Lugares({
  titulo,
  lugares,
  textoVacio,
  alSeleccionarLugar,
  estaCargando,
  textoCargando,
}) {
  return (
    <section className="places-category">
      <h2>{titulo}</h2>
      {estaCargando && <p className="fallback-text">{textoCargando}</p>}
      {!estaCargando && lugares.length === 0 && (
        <p className="fallback-text">{textoVacio}</p>
      )}
      {!estaCargando && lugares.length > 0 && (
        <ul className="places">
          {lugares.map((lugar) => (
            <li key={lugar.id} className="place-item">
              <button onClick={() => alSeleccionarLugar(lugar)}>
                <img
                  src={`${URL_BASE}/${lugar.imagen_src}`}
                  alt={lugar.imagen_alt}
                />
                <h3>{lugar.titulo}</h3>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
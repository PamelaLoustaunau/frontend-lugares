function aRadianes(valor) {
  return (valor * Math.PI) / 180;
}

function calcularDistancia(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = aRadianes(lat2 - lat1);
  const dLon = aRadianes(lng2 - lng1);
  const l1 = aRadianes(lat1);
  const l2 = aRadianes(lat2);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.sin(dLon / 2) * Math.sin(dLon / 2) * Math.cos(l1) * Math.cos(l2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const d = R * c;
  return d;
}

export function ordenarLugaresPorDistancia(lugares, lat, lon) {
  const lugaresOrdenados = [...lugares];
  lugaresOrdenados.sort((a, b) => {
    const distanciaA = calcularDistancia(lat, lon, a.lat, a.lon);
    const distanciaB = calcularDistancia(lat, lon, b.lat, b.lon);
    return distanciaA - distanciaB;
  });
  return lugaresOrdenados;
}
const URL_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export async function obtenerLugaresDisponibles() {
  const respuesta = await fetch(`${URL_BASE}/lugares`);
  const datosRespuesta = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error('Error al obtener los lugares disponibles.');
  }

  return datosRespuesta.lugares;
}

export async function obtenerUsuarios() {
  const respuesta = await fetch(`${URL_BASE}/usuarios`);
  const datosRespuesta = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error('Error al obtener los usuarios.');
  }

  return datosRespuesta.usuarios;
}

export async function obtenerLugaresUsuario(usuarioId) {
  const respuesta = await fetch(`${URL_BASE}/usuarios/${usuarioId}/favoritos`);
  const datosRespuesta = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error('Error al obtener los lugares favoritos del usuario.');
  }

  return datosRespuesta.lugares;
}

export async function agregarFavoritoUsuario(usuarioId, lugarId) {
  const respuesta = await fetch(`${URL_BASE}/usuarios/${usuarioId}/favoritos`, {
    method: 'POST',
    body: JSON.stringify({ lugarId }),
    headers: {
      'Content-Type': 'application/json',
    },
  });

  const datosRespuesta = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error('Error al agregar el lugar a favoritos.');
  }

  return datosRespuesta.mensaje;
}

export async function eliminarFavoritoUsuario(usuarioId, lugarId) {
  const respuesta = await fetch(
    `${URL_BASE}/usuarios/${usuarioId}/favoritos/${lugarId}`,
    {
      method: 'DELETE',
    }
  );

  const datosRespuesta = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error('Error al eliminar el lugar de favoritos.');
  }

  return datosRespuesta.mensaje;
}

export async function crearUsuario(nombre) {
  const respuesta = await fetch(`${URL_BASE}/usuarios`, {
    method: 'POST',
    body: JSON.stringify({ nombre }),
    headers: {
      'Content-Type': 'application/json',
    },
  });

  const datosRespuesta = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(datosRespuesta.mensaje || 'Error al crear el usuario.');
  }

  return datosRespuesta.usuario;
}

export async function eliminarUsuario(usuarioId) {
  const respuesta = await fetch(`${URL_BASE}/usuarios/${usuarioId}`, {
    method: 'DELETE',
  });

  const datosRespuesta = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(datosRespuesta.mensaje || 'Error al eliminar el usuario.');
  }

  return datosRespuesta;
}
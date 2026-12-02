import { useRef, useState, useCallback, useEffect } from 'react';

import Lugares from './components/Lugares.jsx';
import Modal from './components/Modal.jsx';
import ConfirmacionEliminacion from './components/ConfirmacionEliminacion.jsx';
import logoImg from './assets/logo.png';
import LugaresDisponibles from './components/LugaresDisponibles.jsx';
import {
  obtenerUsuarios,
  obtenerLugaresUsuario,
  agregarFavoritoUsuario,
  eliminarFavoritoUsuario,
  crearUsuario,
  eliminarUsuario,
} from './http.js';
import Error from './components/Error.jsx';

const USUARIOS_POR_DEFECTO = [
  { id: 1, nombre: 'Usuario 1' },
  { id: 2, nombre: 'Usuario 2' },
  { id: 3, nombre: 'Usuario 3' },
];

function App() {
  const lugarSeleccionado = useRef();
  const dropdownUsuarioRef = useRef(null);

  const [usuarios, setUsuarios] = useState(USUARIOS_POR_DEFECTO);
  const [usuarioActualId, setUsuarioActualId] = useState(1);
  const [menuUsuariosAbierto, setMenuUsuariosAbierto] = useState(false);

  const [lugaresUsuario, setLugaresUsuario] = useState([]);
  const [estaCargando, setEstaCargando] = useState(false);
  const [error, setError] = useState();

  const [errorActualizandoLugares, setErrorActualizandoLugares] = useState();
  const [modalAbierto, setModalAbierto] = useState(false);

  const [usuarioAEliminar, setUsuarioAEliminar] = useState(null);
  const [usuarioEliminandoId, setUsuarioEliminandoId] = useState(null);

  const [mostrarFormularioUsuario, setMostrarFormularioUsuario] = useState(false);
  const [nuevoNombreUsuario, setNuevoNombreUsuario] = useState('');
  const [creandoUsuario, setCreandoUsuario] = useState(false);

  const usuarioActivo =
    usuarios.find((usuario) => usuario.id === usuarioActualId) || usuarios[0];

  useEffect(() => {
    async function cargarUsuarios() {
      try {
        const listaUsuarios = await obtenerUsuarios();
        if (Array.isArray(listaUsuarios) && listaUsuarios.length > 0) {
          setUsuarios(listaUsuarios);
          setUsuarioActualId((idActual) => idActual ?? listaUsuarios[0].id);
        }
      } catch {
        // Si el backend aún no responde, mantenemos los usuarios por defecto en la UI
      }
    }

    cargarUsuarios();
  }, []);

  useEffect(() => {
    if (!usuarioActualId) {
      return;
    }

    async function cargarLugaresFavoritos() {
      setEstaCargando(true);
      setError(undefined);
      try {
        const lugares = await obtenerLugaresUsuario(usuarioActualId);
        setLugaresUsuario(lugares);
      } catch (err) {
        setError({
          mensaje:
            err.message || 'No se pudieron cargar los lugares del usuario.',
        });
      }

      setEstaCargando(false);
    }

    cargarLugaresFavoritos();
  }, [usuarioActualId]);

  useEffect(() => {
    if (!menuUsuariosAbierto) {
      return;
    }

    function manejarClickAfuera(evento) {
      if (
        dropdownUsuarioRef.current &&
        !dropdownUsuarioRef.current.contains(evento.target)
      ) {
        setMenuUsuariosAbierto(false);
      }
    }

    document.addEventListener('mousedown', manejarClickAfuera);
    return () => document.removeEventListener('mousedown', manejarClickAfuera);
  }, [menuUsuariosAbierto]);

  function manejarSeleccionarUsuario(id) {
    setUsuarioActualId(id);
    setMenuUsuariosAbierto(false);
  }

  const nombreNormalizado = nuevoNombreUsuario.trim().toLowerCase();
  const nombreYaExiste =
    nombreNormalizado.length > 0 &&
    usuarios.some(
      (usuario) => usuario.nombre.trim().toLowerCase() === nombreNormalizado
    );
  const nombreDisponible = nombreNormalizado.length > 0 && !nombreYaExiste;

  async function manejarCrearUsuario(evento) {
    evento.preventDefault();
    if (!nombreDisponible || creandoUsuario) {
      return;
    }

    setCreandoUsuario(true);
    try {
      const usuarioCreado = await crearUsuario(nuevoNombreUsuario.trim());
      setUsuarios((usuariosPrevios) => [...usuariosPrevios, usuarioCreado]);
      setUsuarioActualId(usuarioCreado.id);
      setNuevoNombreUsuario('');
      setMostrarFormularioUsuario(false);
      setMenuUsuariosAbierto(false);
    } catch (err) {
      setErrorActualizandoLugares({
        mensaje: err.message || 'No se pudo crear el usuario.',
      });
    } finally {
      setCreandoUsuario(false);
    }
  }

  function solicitarEliminacionUsuario(usuario) {
    if (!usuario || usuarios.length <= 1 || usuarioEliminandoId !== null) {
      return;
    }
    setMenuUsuariosAbierto(false);
    setUsuarioAEliminar(usuario);
  }

  function cancelarEliminacionUsuario() {
    setUsuarioAEliminar(null);
  }

  const confirmarEliminacionUsuario = useCallback(
    async function confirmarEliminacionUsuario() {
      if (
        !usuarioAEliminar ||
        usuarios.length <= 1 ||
        usuarioEliminandoId !== null
      ) {
        return;
      }

      const idABorrar = usuarioAEliminar.id;
      setUsuarioEliminandoId(idABorrar);

      try {
        await eliminarUsuario(idABorrar);

        setUsuarios((usuariosPrevios) => {
          const restantes = usuariosPrevios.filter(
            (usuario) => usuario.id !== idABorrar
          );
          if (restantes.length > 0 && usuarioActualId === idABorrar) {
            setUsuarioActualId(restantes[0].id);
          }
          return restantes;
        });

        setUsuarioAEliminar(null);
      } catch (err) {
        setErrorActualizandoLugares({
          mensaje: err.message || 'No se pudo eliminar el usuario.',
        });
        setUsuarioAEliminar(null);
      } finally {
        setUsuarioEliminandoId(null);
      }
    },
    [usuarioAEliminar, usuarios.length, usuarioEliminandoId, usuarioActualId]
  );

  function iniciarEliminacionLugar(lugar) {
    setModalAbierto(true);
    lugarSeleccionado.current = lugar;
  }

  function cancelarEliminacionLugar() {
    setModalAbierto(false);
  }

  async function manejarSeleccionLugar(lugarElegido) {
    const lugaresAnteriores = lugaresUsuario;

    setLugaresUsuario((lugaresPrevios) => {
      if (!lugaresPrevios) {
        lugaresPrevios = [];
      }
      if (lugaresPrevios.some((lugar) => lugar.id === lugarElegido.id)) {
        return lugaresPrevios;
      }
      return [lugarElegido, ...lugaresPrevios];
    });

    try {
      await agregarFavoritoUsuario(usuarioActualId, lugarElegido.id);
    } catch (err) {
      setLugaresUsuario(lugaresAnteriores);
      setErrorActualizandoLugares({
        mensaje:
          err.message || 'No se pudo agregar el lugar a tus favoritos.',
      });
    }
  }

  const manejarEliminarLugar = useCallback(
    async function manejarEliminarLugar() {
      const lugaresAnteriores = lugaresUsuario;
      const idAEliminar = lugarSeleccionado.current.id;

      setLugaresUsuario((lugaresPrevios) =>
        lugaresPrevios.filter((lugar) => lugar.id !== idAEliminar)
      );

      try {
        await eliminarFavoritoUsuario(usuarioActualId, idAEliminar);
      } catch (err) {
        setLugaresUsuario(lugaresAnteriores);
        setErrorActualizandoLugares({
          mensaje:
            err.message || 'No se pudo quitar el lugar de tus favoritos.',
        });
      }

      setModalAbierto(false);
    },
    [lugaresUsuario, usuarioActualId]
  );

  function manejarErrorActualizacion() {
    setErrorActualizandoLugares(null);
  }

  return (
    <>
      <Modal abierto={errorActualizandoLugares} alCerrar={manejarErrorActualizacion}>
        {errorActualizandoLugares && (
          <Error
            titulo="¡Ocurrió un error!"
            mensaje={errorActualizandoLugares.mensaje}
            alConfirmar={manejarErrorActualizacion}
          />
        )}
      </Modal>

      <Modal abierto={modalAbierto} alCerrar={cancelarEliminacionLugar}>
        <ConfirmacionEliminacion
          alCancelar={cancelarEliminacionLugar}
          alConfirmar={manejarEliminarLugar}
        />
      </Modal>

      <Modal
        abierto={Boolean(usuarioAEliminar)}
        alCerrar={cancelarEliminacionUsuario}
      >
        {usuarioAEliminar && (
          <ConfirmacionEliminacion
            mensaje={`¿Realmente querés eliminar al usuario "${usuarioAEliminar.nombre}" y sus lugares favoritos?`}
            confirmarAutomaticamente={false}
            alCancelar={cancelarEliminacionUsuario}
            alConfirmar={confirmarEliminacionUsuario}
          />
        )}
      </Modal>

      <header>
        <img src={logoImg} alt="Globo terráqueo estilizado" />
        <h1>Selector de Lugares</h1>
        <p>
          Creá tu colección personal de lugares que te gustaría visitar o que ya
          visitaste.
        </p>

        <div className="selector-usuario">
          <span className="selector-usuario__etiqueta">Usuario activo:</span>

          <div className="dropdown-usuario" ref={dropdownUsuarioRef}>
            <button
              type="button"
              className="dropdown-usuario__trigger"
              aria-expanded={menuUsuariosAbierto}
              onClick={() => setMenuUsuariosAbierto((prev) => !prev)}
            >
              <span>{usuarioActivo ? usuarioActivo.nombre : 'Seleccionar'}</span>
              <span className="dropdown-usuario__flecha" aria-hidden="true">
                ▾
              </span>
            </button>

            {menuUsuariosAbierto && (
              <ul className="dropdown-usuario__menu" role="listbox">
                {usuarios.map((usuario) => {
                  const esActivo = usuario.id === usuarioActualId;
                  const estaBorrandoEste = usuarioEliminandoId === usuario.id;

                  return (
                    <li
                      key={usuario.id}
                      className={`dropdown-usuario__item ${
                        esActivo ? 'dropdown-usuario__item--activo' : ''
                      }`}
                    >
                      <button
                        type="button"
                        className="dropdown-usuario__opcion"
                        onClick={() => manejarSeleccionarUsuario(usuario.id)}
                      >
                        {usuario.nombre}
                      </button>

                      <button
                        type="button"
                        className="btn-eliminar-usuario"
                        onClick={(evento) => {
                          evento.stopPropagation();
                          solicitarEliminacionUsuario(usuario);
                        }}
                        disabled={usuarios.length <= 1 || estaBorrandoEste}
                        title={
                          usuarios.length <= 1
                            ? 'Debe haber al menos un usuario'
                            : `Eliminar a ${usuario.nombre}`
                        }
                        aria-label={`Eliminar a ${usuario.nombre}`}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M3 6h18" />
                          <path d="M8 6V4h8v2" />
                          <path d="M19 6l-1 14H6L5 6" />
                          <path d="M10 11v6" />
                          <path d="M14 11v6" />
                        </svg>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <button
            type="button"
            className="btn-nuevo-usuario"
            onClick={() => {
              setMostrarFormularioUsuario((prev) => !prev);
              setNuevoNombreUsuario('');
            }}
          >
            {mostrarFormularioUsuario ? 'Cancelar' : '+ Nuevo usuario'}
          </button>

          {mostrarFormularioUsuario && (
            <form
              className="form-nuevo-usuario"
              onSubmit={manejarCrearUsuario}
            >
              <input
                type="text"
                placeholder="Nombre de usuario"
                value={nuevoNombreUsuario}
                onChange={(evento) => setNuevoNombreUsuario(evento.target.value)}
                className={`input-usuario ${
                  nombreYaExiste
                    ? 'input-usuario--error'
                    : nombreDisponible
                    ? 'input-usuario--valido'
                    : ''
                }`}
                aria-invalid={nombreYaExiste}
              />
              <button
                type="submit"
                disabled={!nombreDisponible || creandoUsuario}
              >
                {creandoUsuario ? 'Creando...' : 'Crear'}
              </button>

              {nombreYaExiste && (
                <p className="mensaje-usuario mensaje-usuario--error">
                  Nombre de usuario existente, elegí otro.
                </p>
              )}
              {nombreDisponible && (
                <p className="mensaje-usuario mensaje-usuario--valido">
                  Nombre disponible.
                </p>
              )}
            </form>
          )}
        </div>
      </header>
      <main>
        {error && <Error titulo="¡Ocurrió un error!" mensaje={error.mensaje} />}
        {!error && (
          <Lugares
            titulo="Me gustaría visitar ..."
            textoVacio="Seleccioná los lugares que te gustaría visitar más abajo."
            estaCargando={estaCargando}
            textoCargando="Cargando tus lugares favoritos..."
            lugares={lugaresUsuario}
            alSeleccionarLugar={iniciarEliminacionLugar}
          />
        )}

        <LugaresDisponibles
          lugaresFavoritos={lugaresUsuario}
          alSeleccionarLugar={manejarSeleccionLugar}
        />
      </main>
    </>
  );
}

export default App;
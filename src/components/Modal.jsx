import { useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';

function Modal({ abierto, children, alCerrar }) {
  const dialogo = useRef();

  useEffect(() => {
    if (abierto) {
      dialogo.current.showModal();
    } else {
      dialogo.current.close();
    }
  }, [abierto]);

  return createPortal(
    <dialog className="modal" ref={dialogo} onClose={alCerrar}>
      {abierto ? children : null}
    </dialog>,
    document.getElementById('modal')
  );
}

export default Modal;
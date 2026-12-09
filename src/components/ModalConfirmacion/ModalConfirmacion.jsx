import { Modal, Button } from 'react-bootstrap';
import { FaTrash, FaTimes } from 'react-icons/fa';

export function ModalConfirmacion({ show, titulo, mensaje, textoConfirmar = 'Eliminar', onConfirmar, onCancelar }) {
    return (
        <Modal show={show} onHide={onCancelar} centered aria-labelledby="modal-confirmacion-titulo">
            <Modal.Header closeButton>
                <Modal.Title id="modal-confirmacion-titulo" as="h2">{titulo}</Modal.Title>
            </Modal.Header>
            <Modal.Body>{mensaje}</Modal.Body>
            <Modal.Footer>
                <Button variant="secondary" onClick={onCancelar}>
                    <FaTimes aria-hidden="true" /> Cancelar
                </Button>
                <Button variant="danger" onClick={onConfirmar}>
                    <FaTrash aria-hidden="true" /> {textoConfirmar}
                </Button>
            </Modal.Footer>
        </Modal>
    );
}

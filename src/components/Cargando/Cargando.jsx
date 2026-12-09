import { Spinner } from 'react-bootstrap';

export function Cargando({ alto = '50vh', texto = 'Cargando...' }) {
    return (
        <div className="d-flex justify-content-center align-items-center" style={{ height: alto }}>
            <Spinner animation="border" variant="primary" role="status">
                <span className="visually-hidden">{texto}</span>
            </Spinner>
        </div>
    );
}

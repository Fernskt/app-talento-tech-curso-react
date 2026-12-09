import { InputGroup, Form } from 'react-bootstrap';
import { FaSearch } from 'react-icons/fa';
import { useSearch } from '../../context/useSearch';

export function Buscador({ placeholder = 'Buscar productos por nombre o marca...' }) {
    const { busqueda, setBusqueda } = useSearch();

    return (
        <InputGroup className="mb-4">
            <InputGroup.Text id="icono-busqueda">
                <FaSearch aria-hidden="true" />
            </InputGroup.Text>
            <Form.Control
                type="search"
                placeholder={placeholder}
                aria-label="Buscar productos"
                aria-describedby="icono-busqueda"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
            />
        </InputGroup>
    );
}

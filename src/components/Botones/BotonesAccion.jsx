import styled from 'styled-components';

export const BotonAccion = styled.button`
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    background-color: transparent;
    border: 1px solid #ccc;
    border-radius: 5px;
    padding: 5px 10px;
    font: inherit;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
        transform: translateY(-2px);
        box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
    }

    &:focus-visible {
        outline: 3px solid rgba(37, 99, 235, 0.35);
        outline-offset: 2px;
    }
`;

export const BotonEditar = styled(BotonAccion)`
    border-color: #ffc107;
    color: #b58900;

    &:hover {
        background-color: #ffc107;
        color: #fff;
    }
`;

export const BotonEliminar = styled(BotonAccion)`
    border-color: #dc3545;
    color: #dc3545;

    &:hover {
        background-color: #dc3545;
        color: #fff;
    }
`;

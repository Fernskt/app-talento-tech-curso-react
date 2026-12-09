import { useState, useEffect } from "react";
import { collection, getDocs, deleteDoc, doc, getDoc, orderBy, query } from "firebase/firestore";
import { db } from "../../firebase/config";
import { COLECCION_PRODUCTOS, mapearProducto } from "../../firebase/productos";
import { FormularioContainer } from "../FormularioContainer";
import { Alert } from "react-bootstrap";
import { Cargando } from "../Cargando/Cargando";
import { FaEdit, FaTrash } from "react-icons/fa";
import { BotonEditar, BotonEliminar } from "../Botones/BotonesAccion";
import styled from "styled-components";
import { toast } from "react-toastify";
import { ModalConfirmacion } from "../ModalConfirmacion/ModalConfirmacion";
import styles from "./Gestion.module.css";

const ProductoItem = styled.li`
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 0.75rem;
    padding: 12px 16px;
    border-bottom: 1px solid var(--border);
    background-color: var(--surface);
    transition: background-color 0.2s ease;

    &:hover {
        background-color: var(--accent-bg);
    }
`;

const ProductoInfo = styled.div`
    display: flex;
    flex: 1 1 14rem;
    align-items: center;
    gap: 1rem;
    min-width: 0;
    text-align: left;
    font-size: 16px;
`;

const Acciones = styled.div`
    display: flex;
    gap: 0.5rem;
`;

const Gestion = () => {
    const [productos, setProductos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);
    const [productoAEditar, setProductoAEditar] = useState(null);
    const [productoAEliminar, setProductoAEliminar] = useState(null);

    useEffect(() => {
        let activo = true;
        getDocs(query(collection(db, COLECCION_PRODUCTOS), orderBy("id", "desc")))
            .then((resp) => {
                if (!activo) return;
                setProductos(resp.docs.map(mapearProducto));
                setCargando(false);
            })
            .catch((e) => {
                if (!activo) return;
                setError(e);
                setCargando(false);
            });
        return () => {
            activo = false;
        };
    }, []);

    const handleGuardado = async (id, modo) => {
        const snap = await getDoc(doc(db, COLECCION_PRODUCTOS, id));
        if (!snap.exists()) return;
        const actualizado = mapearProducto(snap);
        if (modo === "edicion") {
            setProductos((prev) => prev.map((prod) => (prod.id === id ? actualizado : prod)));
            setProductoAEditar(null);
        } else {
            setProductos((prev) => [actualizado, ...prev]);
        }
    };

    const handleEditClick = (producto) => {
        setProductoAEditar(producto);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const cancelarEdicion = () => {
        setProductoAEditar(null);
    };

    const confirmarEliminacion = async () => {
        const { id } = productoAEliminar;
        setProductoAEliminar(null);
        try {
            await deleteDoc(doc(db, COLECCION_PRODUCTOS, id));
            setProductos((prev) => prev.filter((prod) => prod.id !== id));
            if (productoAEditar?.id === id) setProductoAEditar(null);
            toast.success("Producto eliminado.");
        } catch (e) {
            console.error(e);
            toast.error("No se pudo eliminar el producto.");
        }
    };

    return (
        <section className={styles.gestion}>
            <h2 className={styles.titulo}>Gestión de Productos</h2>
            <FormularioContainer
                productoAEditar={productoAEditar}
                onGuardado={handleGuardado}
                onCancelar={cancelarEdicion}
            />

            <h3 className={styles.subtitulo}>Lista de Productos ({productos.length})</h3>
            {cargando && <Cargando alto="20vh" texto="Cargando productos..." />}
            {error && <Alert variant="danger" role="alert">No se pudieron cargar los productos. Intentá de nuevo más tarde.</Alert>}
            <ul className={styles.lista}>
                {productos.map((prod) => (
                    <ProductoItem key={prod.id} className={productoAEditar?.id === prod.id ? styles.editando : ""}>
                        <ProductoInfo>
                            <img src={prod.imagen} alt={prod.nombre} className={styles.imagen} />
                            <div className={styles.info}>
                                <span className={styles.nombre}>{prod.nombre}</span>
                                <span className={styles.detalle}>{prod.marca} · {prod.precio} · {prod.estado}</span>
                            </div>
                        </ProductoInfo>
                        <Acciones>
                            <BotonEditar type="button" onClick={() => handleEditClick(prod)} aria-label={`Editar ${prod.nombre}`}>
                                <FaEdit aria-hidden="true" /> Editar
                            </BotonEditar>
                            <BotonEliminar type="button" onClick={() => setProductoAEliminar(prod)} aria-label={`Eliminar ${prod.nombre}`}>
                                <FaTrash aria-hidden="true" /> Eliminar
                            </BotonEliminar>
                        </Acciones>
                    </ProductoItem>
                ))}
            </ul>
            <ModalConfirmacion
                show={!!productoAEliminar}
                titulo="Eliminar producto"
                mensaje={`¿Está seguro de que desea eliminar "${productoAEliminar?.nombre ?? ''}"? Esta acción no se puede deshacer.`}
                onConfirmar={confirmarEliminacion}
                onCancelar={() => setProductoAEliminar(null)}
            />
        </section>
    );
};

export default Gestion;

import { useState, useEffect } from "react";
import { collection, getDocs, deleteDoc, doc, getDoc, orderBy, query } from "firebase/firestore";
import { db } from "../../firebase/config";
import { COLECCION_PRODUCTOS, mapearProducto } from "../../firebase/productos";
import { FormularioContainer } from "../FormularioContainer";
import { FaEdit, FaTrash } from "react-icons/fa";
import { BotonEditar, BotonEliminar } from "../Botones/BotonesAccion";
import styles from "./Gestion.module.css";

const Gestion = () => {
    const [productos, setProductos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);
    const [productoAEditar, setProductoAEditar] = useState(null);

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

    const handleDelete = async (id) => {
        const confirmacion = window.confirm("¿Está seguro de que desea eliminar este producto?");
        if (!confirmacion) return;
        try {
            await deleteDoc(doc(db, COLECCION_PRODUCTOS, id));
            setProductos((prev) => prev.filter((prod) => prod.id !== id));
            if (productoAEditar?.id === id) setProductoAEditar(null);
            alert("Producto eliminado.");
        } catch (e) {
            console.error(e);
            alert("No se pudo eliminar el producto.");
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
            {cargando && <p>Cargando productos...</p>}
            {error && <p>Error al cargar los productos.</p>}
            <ul className={styles.lista}>
                {productos.map((prod) => (
                    <li key={prod.id} className={`${styles.item} ${productoAEditar?.id === prod.id ? styles.editando : ""}`}>
                        <img src={prod.imagen} alt={prod.nombre} className={styles.imagen} />
                        <div className={styles.info}>
                            <span className={styles.nombre}>{prod.nombre}</span>
                            <span className={styles.detalle}>{prod.marca} · {prod.precio} · {prod.estado}</span>
                        </div>
                        <BotonEditar type="button" onClick={() => handleEditClick(prod)}>
                            <FaEdit aria-hidden="true" /> Editar
                        </BotonEditar>
                        <BotonEliminar type="button" onClick={() => handleDelete(prod.id)}>
                            <FaTrash aria-hidden="true" /> Eliminar
                        </BotonEliminar>
                    </li>
                ))}
            </ul>
        </section>
    );
};

export default Gestion;

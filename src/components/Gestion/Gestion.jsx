import { useState, useEffect } from "react";
import { collection, getDocs, deleteDoc, doc, getDoc, orderBy, query } from "firebase/firestore";
import { db } from "../../firebase/config";
import { COLECCION_PRODUCTOS, mapearProducto } from "../../firebase/productos";
import { FormularioContainer } from "../FormularioContainer";
import styles from "./Gestion.module.css";

const Gestion = () => {
    const [productos, setProductos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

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

    const handleGuardado = async (id) => {
        const snap = await getDoc(doc(db, COLECCION_PRODUCTOS, id));
        if (snap.exists()) setProductos((prev) => [mapearProducto(snap), ...prev]);
    };

    const handleDelete = async (id) => {
        const confirmacion = window.confirm("¿Está seguro de que desea eliminar este producto?");
        if (!confirmacion) return;
        try {
            await deleteDoc(doc(db, COLECCION_PRODUCTOS, id));
            setProductos((prev) => prev.filter((prod) => prod.id !== id));
            alert("Producto eliminado.");
        } catch (e) {
            console.error(e);
            alert("No se pudo eliminar el producto.");
        }
    };

    return (
        <section className={styles.gestion}>
            <h2 className={styles.titulo}>Gestión de Productos</h2>
            <FormularioContainer onGuardado={handleGuardado} />

            <h3 className={styles.subtitulo}>Lista de Productos ({productos.length})</h3>
            {cargando && <p>Cargando productos...</p>}
            {error && <p>Error al cargar los productos.</p>}
            <ul className={styles.lista}>
                {productos.map((prod) => (
                    <li key={prod.id} className={styles.item}>
                        <img src={prod.imagen} alt={prod.nombre} className={styles.imagen} />
                        <div className={styles.info}>
                            <span className={styles.nombre}>{prod.nombre}</span>
                            <span className={styles.detalle}>{prod.marca} · {prod.precio} · {prod.estado}</span>
                        </div>
                        <button type="button" className={styles.eliminar} onClick={() => handleDelete(prod.id)}>
                            Eliminar
                        </button>
                    </li>
                ))}
            </ul>
        </section>
    );
};

export default Gestion;

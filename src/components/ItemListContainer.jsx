import { useEffect, useRef } from "react";
import Grid from './Grid/Grid';
import Item from "./Item/Item";
import styles from './ItemListContainer.module.css';
import { useProductosPaginados } from "../hooks/useProductosPaginados";

export function ItemListContainer({ Mensaje, soloDestacados = false }) {
    const { productos, cargando, error, hayMas, cargarMas } = useProductosPaginados({ soloDestacados });
    const centinelaRef = useRef(null);

    // Scroll infinito: al acercarse al final de la lista se pide la página siguiente.
    // Se vuelve a armar cada vez que termina una carga, así si el centinela sigue
    // visible (pantalla grande) se encadena la siguiente página.
    useEffect(() => {
        const centinela = centinelaRef.current;
        if (!centinela || cargando || error || !hayMas) return;

        const observer = new IntersectionObserver(
            ([entrada]) => entrada.isIntersecting && cargarMas(),
            { rootMargin: "300px" }
        );
        observer.observe(centinela);
        return () => observer.disconnect();
    }, [cargando, error, hayMas, cargarMas, productos.length]);

    if (cargando && productos.length === 0) return <p>Cargando productos...</p>;
    if (error && productos.length === 0) {
        return (
            <div className={styles.estado}>
                <p>Error al cargar los productos.</p>
                <button type="button" className={styles.reintentar} onClick={cargarMas}>Reintentar</button>
            </div>
        );
    }

    return (
        <section className={styles.seccion}>
            <h2 className={styles.titulo}>{Mensaje}</h2>
            {productos.length === 0 && <p className={styles.estado}>No hay productos para mostrar.</p>}
            <Grid>
                {productos.map((producto) => (
                    <Item
                        key={producto.id}
                        id={producto.id}
                        imagen={producto.imagen}
                        nombre={producto.nombre}
                        marca={producto.marca}
                        precio={producto.precio}
                        estado={producto.estado}
                        limiteCompra={producto.limiteCompra}
                    />
                ))}
            </Grid>

            <div ref={centinelaRef} className={styles.estado} aria-live="polite">
                {cargando && <p>Cargando más productos...</p>}
                {error && (
                    <>
                        <p>No se pudieron cargar más productos.</p>
                        <button type="button" className={styles.reintentar} onClick={cargarMas}>Reintentar</button>
                    </>
                )}
                {!cargando && !error && !hayMas && productos.length > 0 && <p>Ya viste todos los productos.</p>}
            </div>
        </section>
    );
}

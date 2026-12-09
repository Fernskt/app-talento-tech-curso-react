import { useEffect, useMemo, useRef } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Helmet } from "react-helmet-async";
import Item from "./Item/Item";
import { Buscador } from "./Buscador/Buscador";
import styles from './ItemListContainer.module.css';
import { useProductosPaginados } from "../hooks/useProductosPaginados";
import { useSearch } from "../context/useSearch";

const normalizar = (texto) =>
    String(texto ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export function ItemListContainer({ Mensaje, soloDestacados = false }) {
    const { productos, cargando, error, hayMas, cargarMas } = useProductosPaginados({ soloDestacados });
    const { busqueda } = useSearch();
    const centinelaRef = useRef(null);

    const terminoBusqueda = normalizar(busqueda.trim());
    const buscando = terminoBusqueda !== "";

    const productosFiltrados = useMemo(
        () =>
            buscando
                ? productos.filter((p) =>
                      normalizar(`${p.nombre} ${p.marca}`).includes(terminoBusqueda)
                  )
                : productos,
        [productos, buscando, terminoBusqueda]
    );

    useEffect(() => {
        if (buscando && hayMas && !cargando && !error) cargarMas();
    }, [buscando, hayMas, cargando, error, cargarMas]);

    useEffect(() => {
        const centinela = centinelaRef.current;
        if (!centinela || cargando || error || !hayMas) return;

        const observer = new IntersectionObserver(
            ([entrada]) => entrada.isIntersecting && cargarMas(),
            { rootMargin: "300px" }
        );
        observer.observe(centinela);
        return () => observer.disconnect();
    }, [cargando, error, hayMas, cargarMas, productosFiltrados.length]);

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
        <Container className={styles.seccion}>
            <Helmet>
                <title>{`TalentoTech | ${Mensaje}`}</title>
                <meta
                    name="description"
                    content={`${Mensaje} de TalentoTech Store: perfumería de calidad con envíos a todo el país.`}
                />
            </Helmet>

            <h2 className={styles.titulo}>{Mensaje}</h2>
            <Buscador />

            {!cargando && productosFiltrados.length === 0 && !hayMas && (
                <p className={styles.estado}>
                    {buscando ? `No encontramos productos para "${busqueda.trim()}".` : "No hay productos para mostrar."}
                </p>
            )}

            <Row>
                {productosFiltrados.map((producto) => (
                    <Col key={producto.id} xs={12} sm={6} lg={4} xl={3} className="mb-4">
                        <Item
                            id={producto.id}
                            imagen={producto.imagen}
                            nombre={producto.nombre}
                            marca={producto.marca}
                            precio={producto.precio}
                            estado={producto.estado}
                            limiteCompra={producto.limiteCompra}
                        />
                    </Col>
                ))}
            </Row>

            <div ref={centinelaRef} className={styles.estado} aria-live="polite">
                {cargando && <p>Cargando más productos...</p>}
                {error && (
                    <>
                        <p>No se pudieron cargar más productos.</p>
                        <button type="button" className={styles.reintentar} onClick={cargarMas}>Reintentar</button>
                    </>
                )}
                {!cargando && !error && !hayMas && productosFiltrados.length > 0 && <p>Ya viste todos los productos.</p>}
            </div>
        </Container>
    );
}

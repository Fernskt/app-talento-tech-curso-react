import { useEffect, useMemo, useRef } from "react";
import { Container, Row, Col, Button, Spinner, Alert } from "react-bootstrap";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import { Cargando } from "./Cargando/Cargando";
import { Helmet } from "react-helmet-async";
import Item from "./Item/Item";
import { Buscador } from "./Buscador/Buscador";
import styles from './ItemListContainer.module.css';
import { useProductosPaginados, TAMANIO_PAGINA } from "../hooks/useProductosPaginados";
import { useSearch } from "../context/useSearch";

const normalizar = (texto) =>
    String(texto ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export function ItemListContainer({ Mensaje, soloDestacados = false }) {
    const { productos, cargando, error, hayMas, cargarMas, reiniciar } = useProductosPaginados({ soloDestacados });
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

    const verMenos = () => {
        window.scrollTo(0, 0);
        reiniciar();
    };

    if (cargando && productos.length === 0) return <Cargando texto="Cargando productos..." />;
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
                <title>{`Tech Fragancias | ${Mensaje}`}</title>
                <meta
                    name="description"
                    content={`${Mensaje} de Tech Fragancias: perfumería de calidad con envíos a todo el país.`}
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
                {error && (
                    <>
                        <p>No se pudieron cargar más productos.</p>
                        <button type="button" className={styles.reintentar} onClick={cargarMas}>Reintentar</button>
                    </>
                )}
                <div className="d-flex flex-wrap justify-content-center gap-2">
                    {!buscando && productos.length > TAMANIO_PAGINA && (
                        <Button variant="secondary" size="lg" onClick={verMenos} aria-label="Ver menos productos y volver al inicio">
                            <FaChevronUp aria-hidden="true" /> Ver menos
                        </Button>
                    )}
                    {hayMas && !error && (
                        <Button size="lg" className={styles.cargarMas} onClick={cargarMas} disabled={cargando} aria-label="Cargar más productos">
                            {cargando ? <Spinner as="span" animation="border" size="sm" role="status" aria-label="Cargando más productos" /> : <><FaChevronDown aria-hidden="true" /> Cargar más</>}
                        </Button>
                    )}
                </div>
                {!hayMas && !cargando && !error && productos.length > TAMANIO_PAGINA && (
                    <Alert variant="light" className="m-0">No hay más productos para mostrar.</Alert>
                )}
            </div>
        </Container>
    );
}

import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { FaArrowLeft, FaCartPlus } from "react-icons/fa";
import { useCart } from "../../context/useCart";
import { parsearPrecio } from "../../context/parsearPrecio";
import { useProducto } from "../../hooks/useProducto";
import { Cargando } from "../Cargando/Cargando";
import styles from "./ItemDetail.module.css";

const formatearFecha = (fecha) =>
    fecha.toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit', year: 'numeric' });

export function ItemDetailContainer() {
    const { id } = useParams();
    const { addToCart } = useCart();
    const { producto, cargando, error } = useProducto(id);
    const [cantidad, setCantidad] = useState(1);
    const [agregado, setAgregado] = useState(false);

    if (cargando) return <Cargando texto="Cargando producto..." />;
    if (error) return <p>Error al cargar el producto.</p>;
    if (!producto) {
        return (
            <div className={styles.estado}>
                <p>Producto no encontrado.</p>
                <Link to="/productos" className={styles.volver}>Volver a productos</Link>
            </div>
        );
    }

    // El producto se actualiza en vivo: si cambia el estado, la cantidad se ajusta al nuevo límite.
    const sinStock = producto.limiteCompra === 0;
    const sinPrecio = parsearPrecio(producto.precio) === 0;
    const cantidadActual = Math.max(1, Math.min(cantidad, producto.limiteCompra));

    const incrementar = () => cantidadActual < producto.limiteCompra && setCantidad(cantidadActual + 1);
    const decrementar = () => cantidadActual > 1 && setCantidad(cantidadActual - 1);

    const handleAgregar = () => {
        addToCart(producto, cantidadActual);
        setAgregado(true);
    };

    const caracteristicas = [
        ["Marca", producto.marca],
        ["Tipo", producto.tipo],
        ["Género", producto.genero],
        ["Familia olfativa", producto.familia.join(", ")],
        ["Ideal para", producto.usos.join(", ")],
    ].filter(([, valor]) => valor);

    return (
        <section className={styles.pagina}>
            <Helmet>
                <title>{`Tech Fragancias | ${producto.nombre}`}</title>
                <meta
                    name="description"
                    content={`Detalles y precio del producto ${producto.nombre}${producto.marca ? ` de ${producto.marca}` : ""}. ${producto.precio}.`}
                />
            </Helmet>
            <Link to="/productos" className={styles.volver}><FaArrowLeft aria-hidden="true" /> Volver a productos</Link>

            <article className={styles.detalle}>
                <div className={styles.imagenWrap}>
                    <img src={producto.imagen} alt={producto.nombre} className={styles.imagen} />
                </div>

                <div className={styles.info}>
                    <h2 className={styles.nombre}>{producto.nombre}</h2>
                    <p className={styles.precio}>{producto.precio}</p>
                    <span className={`${styles.stock} ${sinStock ? styles.sinStock : ''}`}>
                        {producto.estado}
                    </span>

                    {caracteristicas.length > 0 && (
                        <dl className={styles.caracteristicas}>
                            {caracteristicas.map(([etiqueta, valor]) => (
                                <div key={etiqueta} className={styles.caracteristica}>
                                    <dt>{etiqueta}</dt>
                                    <dd>{valor}</dd>
                                </div>
                            ))}
                        </dl>
                    )}

                    {producto.notas && (
                        <p className={styles.notas}>
                            <strong>Notas:</strong> {producto.notas}
                        </p>
                    )}

                    {!sinStock && !sinPrecio && (
                        <div className={styles.cantidadWrap}>
                            <span className={styles.etiqueta}>Cantidad</span>
                            <div className={styles.contador}>
                                <button
                                    type="button"
                                    onClick={decrementar}
                                    disabled={cantidadActual <= 1}
                                    aria-label="Disminuir cantidad"
                                >
                                    −
                                </button>
                                <span className={styles.valor}>{cantidadActual}</span>
                                <button
                                    type="button"
                                    onClick={incrementar}
                                    disabled={cantidadActual >= producto.limiteCompra}
                                    aria-label="Aumentar cantidad"
                                >
                                    +
                                </button>
                            </div>
                        </div>
                    )}

                    <button
                        type="button"
                        className={styles.agregar}
                        aria-label={`Agregar ${producto.nombre} al carrito`}
                        onClick={handleAgregar}
                        disabled={sinStock || sinPrecio}
                    >
                        {sinStock ? "Sin stock" : sinPrecio ? "Precio a consultar" : (<><FaCartPlus aria-hidden="true" /> Agregar al carrito</>)}
                    </button>

                    {agregado && (
                        <p className={styles.confirmacion} role="status">
                            Producto agregado. <Link to="/carrito">Ver carrito</Link>
                        </p>
                    )}

                    {(producto.urlFragrantica || producto.actualizadoEn) && (
                        <p className={styles.pie}>
                            {producto.urlFragrantica && (
                                <a href={producto.urlFragrantica} target="_blank" rel="noreferrer">
                                    Ver en Fragrantica
                                </a>
                            )}
                            {producto.actualizadoEn && (
                                <span>Actualizado el {formatearFecha(producto.actualizadoEn)}</span>
                            )}
                        </p>
                    )}
                </div>
            </article>
        </section>
    );
}

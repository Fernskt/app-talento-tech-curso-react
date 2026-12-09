import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Row, Col, Spinner } from 'react-bootstrap';
import { FaArrowRight } from 'react-icons/fa';
import Item from './Item/Item';
import { useProductosPaginados } from '../hooks/useProductosPaginados';
import styles from './PaginaInicio.module.css';

const beneficios = [
  { icono: '🚚', titulo: 'Envíos a todo el país', texto: 'Recibí tus compras donde estés.' },
  { icono: '🔒', titulo: 'Compra segura', texto: 'Tus datos y pagos siempre protegidos.' },
  { icono: '⭐', titulo: 'Calidad garantizada', texto: 'Productos seleccionados para vos.' },
];

const MAXIMO_DESTACADOS = 8;

const PaginaInicio = () => {
  const { productos, cargando, error, cargarMas } = useProductosPaginados({ soloDestacados: true });
  const destacados = productos.slice(0, MAXIMO_DESTACADOS);

  return (
    <div>
      <Helmet>
        <title>Tech Fragancias | Perfumería de calidad</title>
        <meta
          name="description"
          content="Explorá nuestro catálogo de perfumes y encontrá tu fragancia al mejor precio. Envíos a todo el país."
        />
      </Helmet>
      <section className={styles.hero}>
        <span className={styles.etiqueta}>Fragancias online</span>
        <h1 className={styles.titulo}>Bienvenido a Tech Fragancias</h1>
        <p className={styles.subtitulo}>
          Descubrí el perfume que habla por vos. Fragancias elegidas para cada momento,
          al mejor precio.
        </p>
        <Link to="/productos" className={styles.botonPrimario}>
          Ver todas las fragancias <FaArrowRight aria-hidden="true" />
        </Link>
      </section>

      {(cargando || error || destacados.length > 0) && (
        <section className={styles.destacados} aria-labelledby="titulo-destacados">
          <h2 id="titulo-destacados" className={styles.tituloSeccion}>Fragancias destacadas</h2>
          <p className={styles.bajada}>Nuestras favoritas, listas para sorprenderte.</p>

          {cargando && <Spinner animation="border" role="status" aria-label="Cargando destacados" />}

          {error && (
            <div>
              <p>No pudimos cargar las fragancias destacadas.</p>
              <button type="button" className={styles.reintentar} onClick={cargarMas}>Reintentar</button>
            </div>
          )}

          <Row className="justify-content-center">
            {destacados.map((producto) => (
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
        </section>
      )}

      <section className={styles.beneficios} aria-label="Beneficios">
        {beneficios.map((b) => (
          <article key={b.titulo} className={styles.beneficio}>
            <span className={styles.icono} aria-hidden="true">{b.icono}</span>
            <h3>{b.titulo}</h3>
            <p>{b.texto}</p>
          </article>
        ))}
      </section>
    </div>
  );
};

export default PaginaInicio;

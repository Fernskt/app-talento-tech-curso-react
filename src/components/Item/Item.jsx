import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, Button } from "react-bootstrap";
import { FaHeart, FaRegHeart, FaEye } from "react-icons/fa";
import styles from "./Item.module.css";

const Item = ({ id, imagen, nombre, marca, precio, estado, limiteCompra }) => {
	const [esFavorito, setEsFavorito] = useState(false);

	return (
		<Card className={`h-100 ${styles.tarjeta}`}>
			<button
				type="button"
				className={styles.favorito}
				onClick={() => setEsFavorito(!esFavorito)}
				aria-label="Marcar como favorito"
				aria-pressed={esFavorito}
			>
				{esFavorito ? <FaHeart color="#dc3545" /> : <FaRegHeart />}
			</button>
			<Card.Img variant="top" className={styles.imagen} src={imagen} alt={nombre} loading="lazy" />
			<Card.Body className="d-flex flex-column px-0 pb-0">
				<Card.Title as="h3" className={styles.nombre}>{nombre}</Card.Title>
				{marca && <Card.Subtitle className={styles.descripcion}>{marca}</Card.Subtitle>}
				<Card.Text className={styles.precio}>{precio}</Card.Text>
				<Card.Text>{limiteCompra > 0 ? estado : "Sin stock"}</Card.Text>
				<Button as={Link} to={`/producto/${id}`} className={styles.boton} aria-label={`Ver detalle de ${nombre}`}>
					<FaEye aria-hidden="true" /> Ver detalle
				</Button>
			</Card.Body>
		</Card>
	);
};

export default Item;

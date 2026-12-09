import { useState } from "react";
import { Link } from "react-router-dom";
import styles from "./Item.module.css";

// Componente reutilizable: recibe los datos del producto por props.
const Item = ({ id, imagen, nombre, marca, precio, estado, limiteCompra }) => {
	const [esFavorito, setEsFavorito] = useState(false);

	return (
		<article className={styles.tarjeta}>
			<button
				className={styles.favorito}
				onClick={() => setEsFavorito(!esFavorito)}
				aria-label="Marcar como favorito"
			>
				{esFavorito ? "❤️" : "🤍"}
			</button>
			<img className={styles.imagen} src={imagen} alt={nombre} width={100} />
			<h3 className={styles.nombre}>{nombre}</h3>
			{marca && <p className={styles.descripcion}>{marca}</p>}
			<p className={styles.precio}>{precio}</p>
			<p>{limiteCompra > 0 ? estado : "Sin stock"}</p>
			<Link to={`/producto/${id}`} className={styles.boton}>
				Ver detalle
			</Link>
		</article>
	);
};

export default Item;

import styles from './FormularioProductos.module.css';

export function FormularioProducto({ datosForm, manejarCambio, manejarEnvio, manejarCambioImagen, enviando = false, inputKey = 0 }) {
    return (
        <form className={styles.formulario} onSubmit={manejarEnvio}>
            <h2 className={styles.titulo}>Agregar Nuevo Producto</h2>

            <div className={styles.campo}>
                <label htmlFor="nombre" className={styles.etiqueta}>Nombre del Producto</label>
                <input
                    id="nombre"
                    className={styles.input}
                    type="text"
                    placeholder="Ej: Camiseta"
                    name="nombre"
                    value={datosForm.nombre}
                    onChange={manejarCambio}
                    required
                />
            </div>

            <div className={styles.campo}>
                <label htmlFor="marca" className={styles.etiqueta}>Marca</label>
                <input
                    id="marca"
                    className={styles.input}
                    type="text"
                    placeholder="Ej: Afnan"
                    name="marca"
                    value={datosForm.marca}
                    onChange={manejarCambio}
                    required
                />
            </div>

            <div className={styles.fila}>
                <div className={styles.campo}>
                    <label htmlFor="precio" className={styles.etiqueta}>Precio</label>
                    <input
                        id="precio"
                        className={styles.input}
                        type="number"
                        min="0"
                        placeholder="Ej: 65000"
                        name="precio"
                        value={datosForm.precio}
                        onChange={manejarCambio}
                        required
                    />
                </div>
                <div className={styles.campo}>
                    <label htmlFor="estado" className={styles.etiqueta}>Estado</label>
                    <select
                        id="estado"
                        className={styles.input}
                        name="estado"
                        value={datosForm.estado}
                        onChange={manejarCambio}
                    >
                        <option value="Disponible">Disponible</option>
                        <option value="Última unidad">Última unidad</option>
                        <option value="Sin stock">Sin stock</option>
                    </select>
                </div>
            </div>

            <div className={styles.campo}>
                <label htmlFor="imagen" className={styles.etiqueta}>Imagen</label>
                <input
                    id="imagen"
                    className={styles.input}
                    key={inputKey}
                    type="file"
                    accept="image/*"
                    name="imagen"
                    onChange={manejarCambioImagen}
                />
            </div>

            <button type="submit" className={styles.boton} disabled={enviando}>
                {enviando ? "Guardando..." : "Guardar Producto"}
            </button>
        </form>
    );
}

import { useState, useEffect } from "react";
import { collection, addDoc, deleteDoc, doc, onSnapshot } from "firebase/firestore";
import { db } from "../../firebase/config";
import { FaTrash, FaPlus } from "react-icons/fa";
import { BotonEliminar } from "../Botones/BotonesAccion";
import styles from "./GestionCupones.module.css";

const COLECCION_CUPONES = "cupones";

const GestionCupones = () => {
    const [cupones, setCupones] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [codigo, setCodigo] = useState("");
    const [descuento, setDescuento] = useState("");
    const [enviando, setEnviando] = useState(false);

    useEffect(() => {
        return onSnapshot(
            collection(db, COLECCION_CUPONES),
            (snap) => {
                setCupones(snap.docs.map((d) => ({ ...d.data(), id: d.id })));
                setCargando(false);
            },
            (error) => {
                console.error(error);
                setCargando(false);
            }
        );
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const codigoLimpio = codigo.trim().toUpperCase();
        const porcentaje = Number(descuento);

        if (!codigoLimpio) {
            alert("Ingresá un código para el cupón.");
            return;
        }
        if (!Number.isFinite(porcentaje) || porcentaje <= 0 || porcentaje > 100) {
            alert("El descuento debe ser un porcentaje entre 1 y 100.");
            return;
        }
        if (cupones.some((c) => c.codigo === codigoLimpio)) {
            alert("Ya existe un cupón con ese código.");
            return;
        }

        setEnviando(true);
        try {
            await addDoc(collection(db, COLECCION_CUPONES), { codigo: codigoLimpio, descuento: porcentaje });
            setCodigo("");
            setDescuento("");
        } catch (error) {
            console.error(error);
            alert("No se pudo crear el cupón.");
        } finally {
            setEnviando(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("¿Está seguro de que desea eliminar este cupón?")) return;
        try {
            await deleteDoc(doc(db, COLECCION_CUPONES, id));
        } catch (error) {
            console.error(error);
            alert("No se pudo eliminar el cupón.");
        }
    };

    return (
        <section className={styles.pagina}>
            <h2 className={styles.titulo}>Gestión de Cupones</h2>

            <form className={styles.formulario} onSubmit={handleSubmit}>
                <div className={styles.campo}>
                    <label htmlFor="codigo" className={styles.etiqueta}>Código</label>
                    <input
                        id="codigo"
                        className={styles.input}
                        type="text"
                        placeholder="Ej: VERANO20"
                        value={codigo}
                        onChange={(e) => setCodigo(e.target.value)}
                        required
                    />
                </div>
                <div className={styles.campo}>
                    <label htmlFor="descuento" className={styles.etiqueta}>Descuento (%)</label>
                    <input
                        id="descuento"
                        className={styles.input}
                        type="number"
                        min="1"
                        max="100"
                        placeholder="Ej: 20"
                        value={descuento}
                        onChange={(e) => setDescuento(e.target.value)}
                        required
                    />
                </div>
                <button type="submit" className={styles.boton} disabled={enviando}>
                    <FaPlus aria-hidden="true" /> {enviando ? "Guardando..." : "Crear cupón"}
                </button>
            </form>

            <h3>Cupones ({cupones.length})</h3>
            {cargando && <p>Cargando cupones...</p>}
            {!cargando && cupones.length === 0 && <p>Todavía no hay cupones.</p>}
            <ul className={styles.lista}>
                {cupones.map((cupon) => (
                    <li key={cupon.id} className={styles.item}>
                        <span className={styles.codigo}>{cupon.codigo}</span>
                        <span className={styles.porcentaje}>{cupon.descuento}% de descuento</span>
                        <BotonEliminar type="button" onClick={() => handleDelete(cupon.id)}>
                            <FaTrash aria-hidden="true" /> Eliminar
                        </BotonEliminar>
                    </li>
                ))}
            </ul>
        </section>
    );
};

export default GestionCupones;

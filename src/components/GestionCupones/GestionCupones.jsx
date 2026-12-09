import { useState, useEffect } from "react";
import { collection, addDoc, deleteDoc, doc, onSnapshot } from "firebase/firestore";
import { db } from "../../firebase/config";
import { toast } from "react-toastify";
import { ModalConfirmacion } from "../ModalConfirmacion/ModalConfirmacion";
import { Cargando } from "../Cargando/Cargando";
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
    const [cuponAEliminar, setCuponAEliminar] = useState(null);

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
            toast.warning("Ingresá un código para el cupón.");
            return;
        }
        if (!Number.isFinite(porcentaje) || porcentaje <= 0 || porcentaje > 100) {
            toast.warning("El descuento debe ser un porcentaje entre 1 y 100.");
            return;
        }
        if (cupones.some((c) => c.codigo === codigoLimpio)) {
            toast.warning("Ya existe un cupón con ese código.");
            return;
        }

        setEnviando(true);
        try {
            await addDoc(collection(db, COLECCION_CUPONES), { codigo: codigoLimpio, descuento: porcentaje });
            toast.success("Cupón creado.");
            setCodigo("");
            setDescuento("");
        } catch (error) {
            console.error(error);
            toast.error("No se pudo crear el cupón.");
        } finally {
            setEnviando(false);
        }
    };

    const confirmarEliminacion = async () => {
        const { id } = cuponAEliminar;
        setCuponAEliminar(null);
        try {
            await deleteDoc(doc(db, COLECCION_CUPONES, id));
            toast.success("Cupón eliminado.");
        } catch (error) {
            console.error(error);
            toast.error("No se pudo eliminar el cupón.");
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
            {cargando && <Cargando alto="20vh" texto="Cargando cupones..." />}
            {!cargando && cupones.length === 0 && <p>Todavía no hay cupones.</p>}
            <ul className={styles.lista}>
                {cupones.map((cupon) => (
                    <li key={cupon.id} className={styles.item}>
                        <span className={styles.codigo}>{cupon.codigo}</span>
                        <span className={styles.porcentaje}>{cupon.descuento}% de descuento</span>
                        <BotonEliminar type="button" onClick={() => setCuponAEliminar(cupon)}>
                            <FaTrash aria-hidden="true" /> Eliminar
                        </BotonEliminar>
                    </li>
                ))}
            </ul>
            <ModalConfirmacion
                show={!!cuponAEliminar}
                titulo="Eliminar cupón"
                mensaje={`¿Está seguro de que desea eliminar el cupón "${cuponAEliminar?.codigo ?? ''}"?`}
                onConfirmar={confirmarEliminacion}
                onCancelar={() => setCuponAEliminar(null)}
            />
        </section>
    );
};

export default GestionCupones;

import { useEffect, useState } from "react";
import { suscribirProducto } from "../firebase/productos";

// Producto en tiempo real: se actualiza solo si cambia en Firestore.
export function useProducto(id) {
    // Guardamos el id junto al resultado: si no coincide con el id actual, estamos cargando.
    const [resultado, setResultado] = useState({ id: null, producto: null, error: null });

    useEffect(() => {
        return suscribirProducto(
            id,
            (producto) => setResultado({ id, producto, error: null }),
            (error) => setResultado({ id, producto: null, error })
        );
    }, [id]);

    const cargando = resultado.id !== id;
    return {
        producto: cargando ? null : resultado.producto,
        cargando,
        error: cargando ? null : resultado.error,
    };
}

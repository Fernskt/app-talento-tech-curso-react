import {
    collection,
    doc,
    getDocs,
    limit,
    onSnapshot,
    orderBy,
    query,
    startAfter,
    where,
} from "firebase/firestore";
import { db } from "./config";

export const COLECCION_PRODUCTOS = "products";
export const TAMANIO_PAGINA = 20;

const LIMITE_POR_ESTADO = {
    "Disponible": Infinity,
    "Última unidad": 1,
    "Sin stock": 0,
};

export function mapearProducto(docSnap) {
    const d = docSnap.data();
    return {
        id: docSnap.id,
        nombre: d.name,
        marca: d.brand,
        tipo: d.type,
        genero: d.gender,
        familia: d.family ?? [],
        usos: d.use_cases ?? [],
        notas: d.notes ?? "",
        precio: d.price,
        estado: d.status,
        limiteCompra: LIMITE_POR_ESTADO[d.status] ?? 0,
        imagen: d.perfume_img || d.image,
        urlFragrantica: d.fragrantica_url ?? null,
        activo: d.active !== false,
        destacado: Boolean(d.featured),
        actualizadoEn: d.updated_at?.toDate?.() ?? null,
    };
}

/**
 * Trae una página de productos activos.
 *
 * - Listado general: ordenado por `id` (numérico) con cursor `startAfter`.
 * - Destacados: `where featured == true` (orden por id de documento).
 *
 * El filtro `active` se aplica en el cliente a propósito: combinarlo con
 * `orderBy("id")` o `featured` en la query exigiría crear índices compuestos
 * en la consola de Firestore. Si una página queda corta por productos
 * inactivos, se sigue pidiendo hasta completar TAMANIO_PAGINA o agotar la colección.
 *
 * @param {{ cursor?: import("firebase/firestore").DocumentSnapshot | null, soloDestacados?: boolean }} opciones
 * @returns {Promise<{ productos: object[], cursor: object | null, hayMas: boolean }>}
 */
export async function obtenerPaginaProductos({ cursor = null, soloDestacados = false } = {}) {
    const coleccion = collection(db, COLECCION_PRODUCTOS);
    const filtro = soloDestacados ? where("featured", "==", true) : orderBy("id");

    const productos = [];
    let ultimo = cursor;
    let hayMas = true;

    while (productos.length < TAMANIO_PAGINA && hayMas) {
        const pedidos = TAMANIO_PAGINA - productos.length;
        const restricciones = [filtro, ...(ultimo ? [startAfter(ultimo)] : []), limit(pedidos)];
        const snap = await getDocs(query(coleccion, ...restricciones));

        for (const docSnap of snap.docs) {
            const producto = mapearProducto(docSnap);
            if (producto.activo) productos.push(producto);
        }
        if (snap.docs.length > 0) ultimo = snap.docs[snap.docs.length - 1];
        hayMas = snap.size === pedidos;
    }

    if (soloDestacados) productos.sort((a, b) => Number(a.id) - Number(b.id));

    return { productos, cursor: ultimo, hayMas };
}

export function suscribirProducto(id, onCambio, onError) {
    return onSnapshot(
        doc(db, COLECCION_PRODUCTOS, String(id)),
        (snap) => {
            const producto = snap.exists() ? mapearProducto(snap) : null;
            onCambio(producto?.activo ? producto : null);
        },
        onError
    );
}

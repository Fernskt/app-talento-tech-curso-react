import { useCallback, useEffect, useRef, useState } from "react";
import { obtenerPaginaProductos, TAMANIO_PAGINA } from "../firebase/productos";

const estadoInicial = (clave) => ({
    clave,
    productos: [],
    cursor: null,
    hayMas: true,
    cargando: true,
    error: null,
});

// Carga productos de Firestore de a páginas. `cargarMas` pide la página siguiente
// (o reintenta la que falló). El estado guarda la consulta a la que pertenece
// (`clave`): si cambia `soloDestacados`, el estado anterior se descarta solo.
export function useProductosPaginados({ soloDestacados = false } = {}) {
    const clave = soloDestacados ? "destacados" : "todos";
    const [estado, setEstado] = useState(() => estadoInicial(clave));
    const vigente = estado.clave === clave ? estado : estadoInicial(clave);

    const enCursoRef = useRef(false);
    const generacionRef = useRef(0); // invalida respuestas de consultas anteriores

    const pedirPagina = useCallback(async (cursor) => {
        const generacion = generacionRef.current;
        const base = (prev) => (prev.clave === clave ? prev : estadoInicial(clave));
        enCursoRef.current = true;

        try {
            const pagina = await obtenerPaginaProductos({ cursor, soloDestacados });
            if (generacion !== generacionRef.current) return;
            setEstado((prev) => ({
                ...base(prev),
                productos: [...base(prev).productos, ...pagina.productos],
                cursor: pagina.cursor,
                hayMas: pagina.hayMas,
                cargando: false,
                error: null,
            }));
        } catch (error) {
            if (generacion !== generacionRef.current) return;
            setEstado((prev) => ({ ...base(prev), cargando: false, error }));
        } finally {
            if (generacion === generacionRef.current) enCursoRef.current = false;
        }
    }, [clave, soloDestacados]);

    // Carga inicial (y reinicio cuando cambia la consulta).
    useEffect(() => {
        generacionRef.current += 1;
        enCursoRef.current = false;
        pedirPagina(null);
        return () => {
            generacionRef.current += 1;
        };
    }, [pedirPagina]);

    const { cursor, hayMas } = vigente;
    const cargarMas = useCallback(() => {
        if (enCursoRef.current || !hayMas) return;
        setEstado((prev) => ({
            ...(prev.clave === clave ? prev : estadoInicial(clave)),
            cargando: true,
            error: null,
        }));
        pedirPagina(cursor);
    }, [clave, cursor, hayMas, pedirPagina]);

    const reiniciar = useCallback(() => {
        generacionRef.current += 1;
        enCursoRef.current = false;
        setEstado(estadoInicial(clave));
        pedirPagina(null);
    }, [clave, pedirPagina]);

    return {
        reiniciar,
        productos: vigente.productos,
        cargando: vigente.cargando,
        error: vigente.error,
        hayMas,
        cargarMas,
    };
}

export { TAMANIO_PAGINA };

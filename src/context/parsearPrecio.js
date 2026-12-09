// Interpreta precios en formato es-AR ("$65.000", "$1.250,50"). Devuelve 0 si no hay
// un monto (por ejemplo "Consultar").
export const parsearPrecio = (precio) => {
    if (typeof precio === 'number') return precio;
    const limpio = String(precio ?? '')
        .replace(/[^0-9.,]/g, '')
        .replace(/\./g, '')
        .replace(',', '.');
    return parseFloat(limpio) || 0;
};

export const formatearPrecio = (monto) =>
    `$${monto.toLocaleString('es-AR', { maximumFractionDigits: 2 })}`;

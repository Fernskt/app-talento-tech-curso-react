import { useState, useEffect } from "react";
import { collection, addDoc, updateDoc, doc, serverTimestamp } from "firebase/firestore";
import { toast } from "react-toastify";
import { db } from "../firebase/config";
import { COLECCION_PRODUCTOS } from "../firebase/productos";
import { formatearPrecio, parsearPrecio } from "../context/parsearPrecio";
import { FormularioProducto } from "./FormularioProductos/FormularioProductos";

const estadoInicial = {
    nombre: "",
    marca: "",
    precio: "",
    estado: "Disponible",
    imagen: "",
};

const datosDesdeProducto = (producto) => ({
    nombre: producto.nombre ?? "",
    marca: producto.marca ?? "",
    precio: String(parsearPrecio(producto.precio) || ""),
    estado: producto.estado ?? "Disponible",
    imagen: producto.imagen ?? "",
});

export function FormularioContainer({ productoAEditar, onGuardado, onCancelar }) {
    const [datosForm, setDatosForm] = useState(estadoInicial);
    const [imagenFile, setImagenFile] = useState(null);
    const [enviando, setEnviando] = useState(false);
    const [inputKey, setInputKey] = useState(0);

    useEffect(() => {
        const timer = setTimeout(() => {
            setDatosForm(productoAEditar ? datosDesdeProducto(productoAEditar) : estadoInicial);
            setImagenFile(null);
            setInputKey((k) => k + 1);
        }, 0);
        return () => clearTimeout(timer);
    }, [productoAEditar]);

    const manejarCambio = (e) => {
        const { name, value } = e.target;
        setDatosForm((prev) => ({ ...prev, [name]: value }));
    };

    const manejarCambioImagen = (e) => {
        setImagenFile(e.target.files[0] ?? null);
    };

    const subirImagen = async () => {
        const formData = new FormData();
        formData.append("image", imagenFile);
        const response = await fetch(
            `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_API_IMGBB_KEY}`,
            { method: "POST", body: formData }
        );
        const data = await response.json();
        if (!data.success) throw new Error("La subida de la imagen a Imgbb falló.");
        return data.data.url;
    };

    const manejarEnvio = async (e) => {
        e.preventDefault();

        const precio = Number(datosForm.precio);
        if (datosForm.nombre.trim() === "" || !Number.isFinite(precio) || precio <= 0) {
            toast.warning("Por favor, complete el nombre y asegúrese de que el precio sea un número mayor a cero.");
            return;
        }
        if (!productoAEditar && !imagenFile) {
            toast.warning("Por favor, selecciona una imagen antes de enviar el formulario.");
            return;
        }

        setEnviando(true);
        try {
            const datos = {
                name: datosForm.nombre.trim(),
                brand: datosForm.marca.trim(),
                price: formatearPrecio(precio),
                status: datosForm.estado,
                updated_at: serverTimestamp(),
            };
            if (imagenFile) {
                const url = await subirImagen();
                datos.image = url;
                datos.perfume_img = url;
            }

            if (productoAEditar) {
                await updateDoc(doc(db, COLECCION_PRODUCTOS, productoAEditar.id), datos);
                toast.success("Producto actualizado con éxito.");
                onGuardado?.(productoAEditar.id, "edicion");
            } else {
                const ref = await addDoc(collection(db, COLECCION_PRODUCTOS), {
                    ...datos,
                    id: Date.now(),
                    active: true,
                    featured: false,
                    created_at: serverTimestamp(),
                });
                toast.success("Producto guardado con éxito.");
                setDatosForm(estadoInicial);
                setImagenFile(null);
                setInputKey((k) => k + 1);
                onGuardado?.(ref.id, "alta");
            }
        } catch (error) {
            console.error("Error en el proceso de envío:", error);
            toast.error("Hubo un error al guardar el producto. Por favor, intentá de nuevo.");
        } finally {
            setEnviando(false);
        }
    };

    return (
        <FormularioProducto
            datosForm={datosForm}
            manejarCambio={manejarCambio}
            manejarEnvio={manejarEnvio}
            manejarCambioImagen={manejarCambioImagen}
            modoEdicion={!!productoAEditar}
            cancelarEdicion={onCancelar}
            enviando={enviando}
            inputKey={inputKey}
        />
    );
}

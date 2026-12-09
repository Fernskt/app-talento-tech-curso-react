import { useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase/config";
import { COLECCION_PRODUCTOS } from "../firebase/productos";
import { formatearPrecio } from "../context/parsearPrecio";
import { FormularioProducto } from "./FormularioProductos/FormularioProductos";

const estadoInicial = {
    nombre: "",
    marca: "",
    precio: "",
    estado: "Disponible",
};

export function FormularioContainer({ onGuardado }) {
    const [datosForm, setDatosForm] = useState(estadoInicial);
    const [imagenFile, setImagenFile] = useState(null);
    const [enviando, setEnviando] = useState(false);
    const [inputKey, setInputKey] = useState(0);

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
        if (!Number.isFinite(precio) || precio < 0) {
            alert("El precio no puede ser negativo.");
            return;
        }
        if (!imagenFile) {
            alert("Por favor, selecciona una imagen antes de enviar el formulario.");
            return;
        }

        setEnviando(true);
        try {
            const url = await subirImagen();
            const nuevoProducto = {
                id: Date.now(),
                name: datosForm.nombre.trim(),
                brand: datosForm.marca.trim(),
                price: formatearPrecio(precio),
                status: datosForm.estado,
                image: url,
                perfume_img: url,
                active: true,
                featured: false,
                created_at: serverTimestamp(),
                updated_at: serverTimestamp(),
            };
            const ref = await addDoc(collection(db, COLECCION_PRODUCTOS), nuevoProducto);
            setDatosForm(estadoInicial);
            setImagenFile(null);
            setInputKey((k) => k + 1);
            onGuardado?.(ref.id);
        } catch (error) {
            console.error("Error en el proceso de envío:", error);
            alert("Hubo un error al guardar el producto. Por favor, intentá de nuevo.");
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
            enviando={enviando}
            inputKey={inputKey}
        />
    );
}

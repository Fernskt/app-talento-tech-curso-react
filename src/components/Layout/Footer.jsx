import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase/config";
import styles from "./Footer.module.css";

function Footer() {
    const [equipo, setEquipo] = useState([]);

    useEffect(() => {
        let activo = true;
        getDocs(collection(db, "equipo"))
            .then((snap) => {
                if (activo) setEquipo(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
            })
            .catch((error) => console.error("Error al cargar el equipo:", error));
        return () => { activo = false; };
    }, []);

    return (
        <footer className={styles.footer}>
            <h3>TalentoTech Store</h3>
            <p>Perfumería de calidad · Buenos Aires, Argentina</p>
            <p>contacto@talentotech.com · +54 11 5555-5555</p>

            {equipo.length > 0 && (
                <ul className={styles.equipo} aria-label="Equipo">
                    {equipo.map((persona) => (
                        <li key={persona.id} className={styles.tarjeta}>
                            <img className={styles.foto} src={persona.fotoURL} alt={persona.nombre} />
                            <strong className={styles.nombre}>{persona.nombre}</strong>
                            <span className={styles.rol}>{persona.rol}</span>
                            <a
                                className={styles.linkedin}
                                href={persona.linkedinURL}
                                target="_blank"
                                rel="noreferrer"
                            >
                                LinkedIn
                            </a>
                        </li>
                    ))}
                </ul>
            )}

            <p>&copy; {new Date().getFullYear()} - TalentoTech Store</p>
        </footer>
    );
}
export default Footer;

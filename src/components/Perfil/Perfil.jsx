import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';
import styles from '../Login/Auth.module.css';

const Perfil = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/');
    };

    return (
        <div className={styles.contenedor}>
            <h2 className={styles.titulo}>Mi Perfil</h2>
            <p className={styles.pie}>¡Hola de nuevo, {user.email}!</p>
            <span className={styles.rol}>{user.rol === 'admin' ? 'Administrador' : 'Usuario'}</span>
            <button type="button" className={styles.cerrar} onClick={handleLogout}>
                Cerrar Sesión
            </button>
        </div>
    );
};

export default Perfil;

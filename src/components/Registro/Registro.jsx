import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';
import styles from '../Login/Auth.module.css';

const Registro = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const [enviando, setEnviando] = useState(false);
    const { signup } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setEnviando(true);

        try {
            await signup(email, password);
            navigate('/');
        } catch (err) {
            if (err.code === 'auth/email-already-in-use') {
                const quiereLoguearse = window.confirm(
                    'Este correo electrónico ya está registrado. ¿Desea intentar iniciar sesión?'
                );
                navigate(quiereLoguearse ? '/login' : '/');
            } else {
                setError('Ocurrió un error al registrar el usuario. Verifique los datos e intente nuevamente.');
                console.error('Error en el registro:', err.message);
            }
        } finally {
            setEnviando(false);
        }
    };

    return (
        <div className={styles.contenedor}>
            <h2 className={styles.titulo}>Crear una nueva cuenta</h2>
            <form className={styles.formulario} onSubmit={handleSubmit}>
                <div className={styles.campo}>
                    <label htmlFor="email" className={styles.etiqueta}>Correo Electrónico</label>
                    <input
                        id="email"
                        className={styles.input}
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <div className={styles.campo}>
                    <label htmlFor="password" className={styles.etiqueta}>Contraseña</label>
                    <input
                        id="password"
                        className={styles.input}
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        minLength={6}
                        placeholder="Mínimo 6 caracteres"
                    />
                </div>
                {error && <p className={styles.error} role="alert">{error}</p>}
                <button type="submit" className={styles.boton} disabled={enviando}>
                    {enviando ? 'Registrando...' : 'Registrarse'}
                </button>
            </form>
            <p className={styles.pie}>¿Ya tenés una cuenta? <Link to="/login">Iniciá sesión</Link></p>
        </div>
    );
};

export default Registro;

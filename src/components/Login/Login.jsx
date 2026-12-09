import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';
import styles from './Auth.module.css';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const [enviando, setEnviando] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError(null);
        setEnviando(true);
        try {
            await login(email, password);
            navigate('/');
        } catch (err) {
            console.error('Error en el login:', err.code, err.message);
            setError('Correo o contraseña incorrectos.');
        } finally {
            setEnviando(false);
        }
    };

    return (
        <div className={styles.contenedor}>
            <h2 className={styles.titulo}>Iniciar Sesión</h2>
            <form className={styles.formulario} onSubmit={handleLogin}>
                <div className={styles.campo}>
                    <label htmlFor="email" className={styles.etiqueta}>Correo electrónico</label>
                    <input
                        id="email"
                        className={styles.input}
                        type="email"
                        placeholder="Correo electrónico"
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
                        placeholder="Contraseña"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                {error && <p className={styles.error} role="alert">{error}</p>}
                <button type="submit" className={styles.boton} disabled={enviando}>
                    {enviando ? 'Ingresando...' : 'Ingresar'}
                </button>
            </form>
            <p className={styles.pie}>¿No tenés una cuenta? <Link to="/registro">Registrate aquí</Link></p>
        </div>
    );
};

export default Login;

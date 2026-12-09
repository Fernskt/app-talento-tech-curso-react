import React, { useState } from 'react';
import styles from './Header.module.css';
import { Link, useNavigate } from 'react-router-dom';
import { CartWidget } from '../CartWidget/CartWidget';
import { FaSignInAlt, FaSignOutAlt } from 'react-icons/fa';
import { useAuth } from '../../context/useAuth';

const Header = () => {
	const [abierto, setAbierto] = useState(false);
	const cerrar = () => setAbierto(false);
	const { user, logout } = useAuth();
	const navigate = useNavigate();

	const handleLogout = async () => {
		cerrar();
		await logout();
		navigate('/');
	};

	return (
		<header className={styles.header}>
			<Link to="/" className={styles.logo} aria-label="Ir al inicio" onClick={cerrar}>
				TalentoTech
			</Link>

			<div className={styles.carrito}>
				<CartWidget />
			</div>

			<button
				type="button"
				className={styles.hamburguesa}
				aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
				aria-expanded={abierto}
				aria-controls="menu-principal"
				onClick={() => setAbierto((v) => !v)}
			>
				<span className={`${styles.barra} ${abierto ? styles.barraAbierta : ''}`} />
			</button>

			<div
				id="menu-principal"
				className={`${styles.menu} ${abierto ? styles.menuAbierto : ''}`}
			>
				<nav aria-label="Navegación principal" className={styles.nav}>
					<ul className={styles.navList}>
						<li>
							<Link to="/" className={styles.link} onClick={cerrar}>Inicio</Link>
						</li>
						<li>
							<Link to="/productos" className={styles.link} onClick={cerrar}>Productos</Link>
						</li>
						<li>
							<Link to="/destacados" className={styles.link} onClick={cerrar}>Destacados</Link>
						</li>
						{user?.rol === 'admin' && (
							<li>
								<Link to="/admin/cupones" className={styles.link} onClick={cerrar}>Cupones</Link>
							</li>
						)}
						{user && (
							<li>
								<Link to="/perfil" className={styles.link} onClick={cerrar}>Perfil</Link>
							</li>
						)}
					</ul>
				</nav>

				{user?.rol === 'admin' && (
					<Link to="/alta" className={styles.loginButton} onClick={cerrar}>
						Gestión de Productos
					</Link>
				)}
				{user ? (
					<button type="button" className={styles.loginButton} onClick={handleLogout}>
						<FaSignOutAlt aria-hidden="true" /> Cerrar Sesión
					</button>
				) : (
					<Link to="/login" className={styles.loginButton} onClick={cerrar}>
						<FaSignInAlt aria-hidden="true" /> Login
					</Link>
				)}
			</div>
		</header>
	);
};

export default Header;

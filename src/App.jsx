import './App.css';
import { Layout } from './components/Layout/Layout';
import { ItemListContainer } from './components/ItemListContainer';
import { ItemDetailContainer } from './components/ItemDetail/ItemDetailContainer';
import { Carrito } from './components/Carrito/Carrito';
import Login from './components/Login/Login';
import Registro from './components/Registro/Registro';
import Perfil from './components/Perfil/Perfil';
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute';
import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { SearchProvider } from './context/SearchProvider';
import { Cargando } from './components/Cargando/Cargando';
import PaginaInicio from './components/PaginaInicio';

const Gestion = lazy(() => import('./components/Gestion/Gestion'));
const GestionCupones = lazy(() => import('./components/GestionCupones/GestionCupones'));

function App() {

  return (
    <SearchProvider>
    <Suspense fallback={<Cargando />}>
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<PaginaInicio />} />
        <Route path="/productos" element={<ItemListContainer
          Mensaje={"Todos los productos"} />} />
        <Route path="/destacados" element={<ItemListContainer
          Mensaje={"Productos destacados"} soloDestacados />} />
        <Route path="/producto/:id" element={<ItemDetailContainer />} />
        <Route path="/carrito" element={<Carrito />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
        <Route
          path="/perfil"
          element={
            <ProtectedRoute>
              <Perfil />
            </ProtectedRoute>
          }
        />
        <Route
          path="/alta"
          element={
            <ProtectedRoute rolesPermitidos={['admin']}>
              <Gestion />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/cupones"
          element={
            <ProtectedRoute rolesPermitidos={['admin']}>
              <GestionCupones />
            </ProtectedRoute>
          }
        />
      </Route>
    </Routes>
      <ToastContainer position="bottom-right" autoClose={3000} theme="colored" />
    </Suspense>
    </SearchProvider>
  );
}
export default App;

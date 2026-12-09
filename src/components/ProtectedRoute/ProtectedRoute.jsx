import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';

import { Cargando } from '../Cargando/Cargando';

const ProtectedRoute = ({ children, rolesPermitidos }) => {
    const { user, loading } = useAuth();

    if (loading) {
        return <Cargando />;
    }

    if (!user || (rolesPermitidos && !rolesPermitidos.includes(user.rol))) {
        return <Navigate to="/login" replace />;
    }

    return <>{children}</>;
};

export default ProtectedRoute;

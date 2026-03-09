import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';

const ProtectedRoute = ({ allowedRoles }) => {
    const { isAuthenticated, user } = useSelector((state) => state.auth);

    // 1. Check if user is logged in
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    // 2. Check Role permissions (optional)
    if (allowedRoles && !allowedRoles.includes(user?.role)) {
        // Redirect to unauthorized or dashboard if they don't have access
        return <Navigate to="/" replace />;
    }

    return <Outlet />;
};

export default ProtectedRoute;

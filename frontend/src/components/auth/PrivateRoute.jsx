import React from 'react'
import { useAuth } from '../../context/authcontext/AuthProvider'
import { Navigate, Outlet } from 'react-router-dom';

function PrivateRoute() {
    const { user } = useAuth();
    return user ? <Outlet /> : <Navigate to="/admin/login" replace />;
}

export default PrivateRoute
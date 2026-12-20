import React from 'react'
import { useAuth } from '../../context/authcontext/AuthProvider'
import { Navigate, Outlet } from 'react-router-dom';

function PublicRoute() {
    const { user } = useAuth();


    return user
        ? <Navigate to="/admin/dashboard" replace />
        : <Outlet />;
}

export default PublicRoute;
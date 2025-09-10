import React from 'react'
import Header from '../home/Header'
import Sidebar from './Sidebar'
import { Outlet } from 'react-router-dom'
import { useAuth } from '../../context/authcontext/AuthProvider'

function AdminLayout() {
    const { user } = useAuth();
    return (
        <>
            <div className='h-screen overflow-y-hidden'>
                <div className=' border-1 border-white border-b-gray-300 px-10'>
                    <Header title="Logout" />
                </div>
                <div className='flex'>
                    <Sidebar />
                    <div className='p-5 bg-blue-50 h-[100vh] flex-1'>
                        <Outlet />

                    </div>
                </div>
            </div>
        </>
    )
}

export default AdminLayout
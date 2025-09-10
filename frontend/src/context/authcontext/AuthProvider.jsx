import React, { useContext, useEffect, useState } from 'react'
import { AuthContext } from './AuthContext'
import { useNavigate } from 'react-router-dom';

function AuthProvider({ children }) {
    const [user, setUser] = useState();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchUser = () => {
            const userDetails = JSON.parse(localStorage.getItem("user"));
            if (userDetails) {
                setUser(userDetails);
            }

        }
        fetchUser();
    }, [])


    return (
        <>
            <AuthContext.Provider value={{ user, setUser }}>
                {children}
            </AuthContext.Provider>
        </>
    )
}

export const useAuth = () => {
    return useContext(AuthContext);
}

export default AuthProvider
'use client';
import React, { createContext, useContext, useState, useEffect } from 'react';
import { AuthenticationService } from '@/lib/services/AuthenticationService';
import { OpenAPI } from '@/lib/core/OpenAPI';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [token, setToken] = useState(null);

    useEffect(() => {
        // Check if user is logged in on mount
        const storedToken = localStorage.getItem('auth_token');
        if (storedToken) {
            OpenAPI.TOKEN = storedToken;
            setToken(storedToken);
            fetchMe();
        } else {
            setLoading(false);
        }
    }, []);

    const fetchMe = async () => {
        try {
            const response = await AuthenticationService.getMeApiAuthMeGet();
            if (response.code === 200) {
                setUser(response.data);
            } else {
                logout();
            }
        } catch (error) {
            console.error('Failed to fetch user:', error);
            logout();
        } finally {
            setLoading(false);
        }
    };

    const login = async (credentials) => {
        try {
            const response = await AuthenticationService.loginApiAuthLoginPost(credentials);
            if (response.code === 200 && response.data?.access_token) {
                const accessToken = response.data.access_token;
                localStorage.setItem('auth_token', accessToken);
                OpenAPI.TOKEN = accessToken;
                setToken(accessToken);
                await fetchMe();
                return { success: true };
            }
            return { success: false, message: response.message || 'Login failed' };
        } catch (error) {
            console.error('Login error:', error);
            return { success: false, message: 'An error occurred during login' };
        }
    };

    const logout = () => {
        localStorage.removeItem('auth_token');
        OpenAPI.TOKEN = undefined;
        setToken(null);
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, token, loading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);

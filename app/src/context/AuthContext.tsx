import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
    _id: string;
    name: string;
    email: string;
    role: string;
    phone?: string;
    address?: string;
    goldCoins?: number;
}


interface AuthContextType {
    user: User | null;
    token: string | null;
    login: (userData: any) => void;
    logout: () => void;
    updateUser: (userData: any) => void;
    isAuthenticated: boolean;
}


const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(null);

    useEffect(() => {
        const savedUser = localStorage.getItem('soni_user');
        const savedToken = localStorage.getItem('soni_token');
        if (savedUser && savedToken) {
            setUser(JSON.parse(savedUser));
            setToken(savedToken);
        }
    }, []);

    const login = (userData: any) => {
        const { token, ...user } = userData;
        setUser(user);
        setToken(token);
        localStorage.setItem('soni_user', JSON.stringify(user));
        localStorage.setItem('soni_token', token);
    };

    const logout = () => {
        setUser(null);
        setToken(null);
        localStorage.removeItem('soni_user');
        localStorage.removeItem('soni_token');
    };

    const updateUser = (userData: any) => {
        setUser(userData);
        localStorage.setItem('soni_user', JSON.stringify(userData));
    };

    return (
        <AuthContext.Provider value={{ user, token, login, logout, updateUser, isAuthenticated: !!token }}>
            {children}
        </AuthContext.Provider>
    );

};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

import { useState } from 'react';
import AuthContext from './AuthContext';
import type { User } from '../../types';
import { userLogin,  clearToken } from './../api';
import type { ReactNode } from 'react';

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);

    const login = async (name: string, password: string) => {
        const response = await userLogin(name, password);
        setUser({ Name: response.Name, ID: response.ID });
    };

    const logout = () => {
        setUser(null);
        clearToken();
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

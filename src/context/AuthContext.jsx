import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    useEffect(() => {
        // Check if user is logged in on mount
        const storedUser = localStorage.getItem('cv_app_user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    const login = (email, password) => {
        const users = JSON.parse(localStorage.getItem('cv_app_users') || '[]');
        const foundUser = users.find(u => u.email === email && u.password === password);

        if (foundUser) {
            const { password, ...userWithoutPassword } = foundUser;
            setUser(userWithoutPassword);
            localStorage.setItem('cv_app_user', JSON.stringify(userWithoutPassword));
            return { success: true };
        }
        return { success: false, error: 'Invalid email or password' };
    };

    const register = (name, email, password) => {
        const users = JSON.parse(localStorage.getItem('cv_app_users') || '[]');

        if (users.find(u => u.email === email)) {
            return { success: false, error: 'Email already exists' };
        }

        const newUser = { id: Date.now(), name, email, password };
        users.push(newUser);
        localStorage.setItem('cv_app_users', JSON.stringify(users));

        // Auto login after register
        const { password: _, ...userWithoutPassword } = newUser;
        setUser(userWithoutPassword);
        localStorage.setItem('cv_app_user', JSON.stringify(userWithoutPassword));

        return { success: true };
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('cv_app_user');
    };

    const updateProfile = (updatedData) => {
        const users = JSON.parse(localStorage.getItem('cv_app_users') || '[]');
        const userIndex = users.findIndex(u => u.email === user.email);

        if (userIndex !== -1) {
            const updatedUser = { ...users[userIndex], ...updatedData };
            users[userIndex] = updatedUser;
            localStorage.setItem('cv_app_users', JSON.stringify(users));

            const { password, ...userWithoutPassword } = updatedUser;
            setUser(userWithoutPassword);
            localStorage.setItem('cv_app_user', JSON.stringify(userWithoutPassword));
            return { success: true };
        }
        return { success: false, error: 'User not found' };
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, updateProfile }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);

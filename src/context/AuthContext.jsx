import { createContext, useContext, useEffect, useState } from "react";
import { USERS } from "../data/users";

const AuthContext = createContext(null);
const USER_STORAGE_KEY = "relatos_current_user";
const ORDERS_STORAGE_KEY = "relatos_orders_history";

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        try {
            const saved = localStorage.getItem(USER_STORAGE_KEY);
            return saved ? JSON.parse(saved) : null;
        } catch {
            return null;
        }
    });

    const [orders, setOrders] = useState(() => {
        try {
            const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });

    useEffect(() => {
        try {
            if (user) {
                localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
            } else {
                localStorage.removeItem(USER_STORAGE_KEY);
            }
        } catch {
            // Ignorar errores de almacenamiento
        }
    }, [user]);

    useEffect(() => {
        try {
            localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
        } catch {
            // Ignorar errores de almacenamiento
        }
    }, [orders]);

    const login = (email, password) => {
        const found = USERS.find(
            (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
        );
        if (!found) return false;
        setUser(found);
        return true;
    };

    const logout = () => setUser(null);

    const recordOrder = ({ items, total }) => {
        const newOrder = {
            id: `ORD-${Date.now().toString().slice(-6)}`,
            date: new Date().toLocaleDateString("es-PE"),
            userEmail: user ? user.email : "invitado@relatos.com",
            userName: user ? user.name : "Invitado",
            items,
            total
        };
        setOrders((prev) => [newOrder, ...prev]);
        return newOrder;
    };

    const userOrders = user
        ? orders.filter((o) => o.userEmail === user.email)
        : orders;

    return (
        <AuthContext.Provider value={{ user, login, logout, orders, userOrders, recordOrder }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
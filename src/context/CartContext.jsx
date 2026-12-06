import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);
const CART_STORAGE_KEY = "relatos_cart_items";

export function CartProvider({ children }) {
    const [items, setItems] = useState(() => {
        try {
            const saved = localStorage.getItem(CART_STORAGE_KEY);
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        try {
            localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
        } catch {
            // Ignorar errores de almacenamiento
        }
    }, [items]);

    const addToCart = (book) => {
        const discount = book.discount || 0;
        const finalPrice = Number((book.price * (1 - discount / 100)).toFixed(2));
        setItems((prev) => {
            const existing = prev.find((i) => i.id === book.id);
            if (existing) {
                return prev.map((i) => (i.id === book.id ? { ...i, quantity: i.quantity + 1 } : i));
            }
            return [...prev, { id: book.id, title: book.title, price: finalPrice, quantity: 1 }];
        });
        setIsOpen(true);
    };

    const updateQuantity = (id, quantity) => {
        if (quantity <= 0) {
            removeItem(id);
            return;
        }
        setItems((prev) => prev.map((i) => (i.id === id ? { ...i, quantity } : i)));
    };

    const removeItem = (id) => {
        setItems((prev) => prev.filter((i) => i.id !== id));
    };

    const clearCart = () => setItems([]);

    const total = useMemo(
        () => Number(items.reduce((acc, item) => acc + item.price * item.quantity, 0).toFixed(2)),
        [items]
    );

    const totalCount = useMemo(
        () => items.reduce((acc, item) => acc + item.quantity, 0),
        [items]
    );

    return (
        <CartContext.Provider
            value={{ items, isOpen, setIsOpen, addToCart, updateQuantity, removeItem, clearCart, total, totalCount }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    return useContext(CartContext);
}
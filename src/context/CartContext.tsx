"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type CartItem = {
 id: string;
 name: string;
 price: number;
 quantity: number;
 image: string;
};

type CartContextType = {
 items: CartItem[];
 addToCart: (item: CartItem) => void;
 removeFromCart: (id: string) => void;
 updateQuantity: (id: string, quantity: number) => void;
 clearCart: () => void;
 isCartOpen: boolean;
 setIsCartOpen: (isOpen: boolean) => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
 const [items, setItems] = useState<CartItem[]>([]);
 const [isCartOpen, setIsCartOpen] = useState(false);

 // Load from localStorage on mount
 useEffect(() => {
 const stored = localStorage.getItem("lifenet_cart");
 if (stored) {
 try {
 setItems(JSON.parse(stored));
 } catch (e) {
 console.error("Failed to parse cart", e);
 }
 }
 }, []);

 // Save to localStorage on change
 useEffect(() => {
 localStorage.setItem("lifenet_cart", JSON.stringify(items));
 }, [items]);

 const addToCart = (newItem: CartItem) => {
 setItems((prev) => {
 const existing = prev.find((item) => item.id === newItem.id);
 if (existing) {
 return prev.map((item) =>
 item.id === newItem.id ? { ...item, quantity: item.quantity + newItem.quantity } : item
 );
 }
 return [...prev, newItem];
 });
 setIsCartOpen(true);
 };

 const removeFromCart = (id: string) => {
 setItems((prev) => prev.filter((item) => item.id !== id));
 };

 const updateQuantity = (id: string, quantity: number) => {
 setItems((prev) =>
 prev.map((item) => (item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item))
 );
 };

 const clearCart = () => {
 setItems([]);
 };

 return (
 <CartContext.Provider
 value={{ items, addToCart, removeFromCart, updateQuantity, clearCart, isCartOpen, setIsCartOpen }}
 >
 {children}
 </CartContext.Provider>
 );
}

export function useCart() {
 const context = useContext(CartContext);
 if (context === undefined) {
 throw new Error("useCart must be used within a CartProvider");
 }
 return context;
}

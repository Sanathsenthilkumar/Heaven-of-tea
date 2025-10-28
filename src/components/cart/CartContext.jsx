import React, { createContext, useContext, useState, useEffect } from "react";
import axios from 'axios'

const CartContext = createContext();

export const useCart = () => useContext(CartContext)

export const CartProvider = ({ children }) => {
    const[cartItems, setCartItems] = useState([]);

    const fetchCartItems = async () => {
        try {
            const response = await axios.get('http://localhost:3000/getCart', { withCredentials: true });
            if (response.data?.cart) {
                setCartItems(response.data.cart); // Ensure cartItems contains full product details
            } else {
                setCartItems([]);
                console.warn("Received empty or invalid cart data");
            }
        } catch (err) {
            console.error("Failed to fetch cart:", err.message);
        }
    };
    useEffect(() => {
        fetchCartItems();  // Fetch cart items on initial load
    }, []);

const addToCart = async (productId) => {
    try {
        const response = await axios.post('http://localhost:3000/addToCart', { productId }, { withCredentials: true });
        if (response.status === 200) {
            // Update cartItems state immediately
            const updatedCartResponse = await axios.get('http://localhost:3000/getCart', { withCredentials: true });
            if (updatedCartResponse.data?.cart) {
                setCartItems(updatedCartResponse.data.cart); // Update cartItems with the latest data
            }        }
    } catch (err) {
        console.log("Error updating cart:", err);
    }
};

const updateCartItem = async (productId, quantity) => {
    try {
      await axios.post(
        'http://localhost:3000/updateCart',
        { productId, quantity },
        { withCredentials: true }
      );
      await fetchCartItems();
    } catch (err) {
      console.error("Error updating cart quantity:", err);
    }
  };

const removeFromCart = async (productId) => {
    try {
        //console.log("Removing product with ID:", productId); // Debugging log
        // Send a request to the backend to remove the product
        const response = await axios.post('http://localhost:3000/removeFromCart', { productId }, { withCredentials: true });

        if (response.status === 200) {
            // Update cartItems state immediately after successful removal
            setCartItems((prev) => prev.filter((item) => item._id !== productId));
        }
    } catch (err) {
        console.error("Error removing product from cart:", err.message);
    }
};

// Function to calculate total price
const getTotalPrice = () => {
    return cartItems.reduce((total, item) => 
        total + (item.productPrice * (item.quantity || 1)), 0
    );
};
const getCartCount = () => {
    return cartItems.length;
};
const isInCart = (productId) => {
    return cartItems.some(item => item._id === productId);
};
return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateCartItem, getCartCount, fetchCartItems, isInCart, getTotalPrice }}>
        {children}
    </CartContext.Provider>
);
};
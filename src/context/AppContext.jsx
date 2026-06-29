import React, { createContext, useState, useEffect, useContext } from 'react';
import userApi from '../api/userApi';
import cartApi from '../api/cartApi';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [loading, setLoading] = useState(true);

  // Initialize Auth State from localStorage
  useEffect(() => {
    const initializeAuth = async () => {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        try {
          const parsedUser = JSON.parse(storedUser);
          setUser(parsedUser);
          // Fetch initial cart for user
          await fetchCart(parsedUser.id);
        } catch (e) {
          console.error("Failed to parse stored user", e);
          localStorage.removeItem('user');
        }
      }
      setLoading(false);
    };
    initializeAuth();
  }, []);

  // Update cart count whenever cart changes
  useEffect(() => {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    setCartCount(count);
  }, [cart]);

  // Fetch user's cart
  const fetchCart = async (userId) => {
    try {
      const cartItems = await cartApi.getCartByUser(userId);
      setCart(cartItems);
    } catch (error) {
      console.error("Failed to fetch cart", error);
    }
  };

  // User Login Action
  const login = async (email, password) => {
    const result = await userApi.login({ email, password });
    if (result === 'login success') {
      // Fetch all users to find the profile for this email
      const allUsers = await userApi.getAllUsers();
      const userProfile = allUsers.find(
        (u) => u.email.toLowerCase() === email.toLowerCase()
      );

      if (userProfile) {
        // Exclude password in local storage for safety
        const safeUser = {
          id: userProfile.id,
          name: userProfile.name,
          email: userProfile.email,
          phone: userProfile.phone
        };
        setUser(safeUser);
        localStorage.setItem('user', JSON.stringify(safeUser));
        await fetchCart(safeUser.id);
        return safeUser;
      } else {
        throw new Error("User profile not found in database.");
      }
    } else {
      throw new Error(result || "Invalid email or password");
    }
  };

  // User Registration Action
  const register = async (userData) => {
    return await userApi.register(userData);
  };

  // User Logout Action
  const logout = () => {
    setUser(null);
    setCart([]);
    localStorage.removeItem('user');
  };

  // Add Item to Cart
  const addItemToCart = async (productId, quantity = 1) => {
    if (!user) {
      throw new Error("Please log in to add items to the cart.");
    }

    // Check if item is already in cart
    const existingItem = cart.find(item => item.product.id === productId);

    if (existingItem) {
      const newQty = existingItem.quantity + quantity;
      const updated = await cartApi.updateQuantity(existingItem.id, newQty);
      // Refresh cart
      await fetchCart(user.id);
      return updated;
    } else {
      const cartReq = {
        userId: user.id,
        productId: productId,
        quantity: quantity
      };
      const created = await cartApi.addToCart(cartReq);
      // Refresh cart
      await fetchCart(user.id);
      return created;
    }
  };

  // Update Cart Quantity
  const updateCartItemQty = async (cartId, quantity) => {
    if (quantity <= 0) {
      return removeCartItem(cartId);
    }
    const updated = await cartApi.updateQuantity(cartId, quantity);
    if (user) await fetchCart(user.id);
    return updated;
  };

  // Remove Item from Cart
  const removeCartItem = async (cartId) => {
    const result = await cartApi.removeCartItem(cartId);
    if (user) await fetchCart(user.id);
    return result;
  };

  // Clear Cart
  const clearCart = async () => {
    if (!user) return;
    await cartApi.clearCart(user.id);
    setCart([]);
  };

  return (
    <AppContext.Provider value={{
      user,
      cart,
      cartCount,
      loading,
      login,
      register,
      logout,
      fetchCart,
      addItemToCart,
      updateCartItemQty,
      removeCartItem,
      clearCart
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);

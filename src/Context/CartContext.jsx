import { createContext, useContext, useState } from "react";

//1. Create the context
const CartContext = createContext();

//2. Create a provider and implement the values for context
export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);

  const addToCart = (foodToAdd) => {
    const itemExists = cart.find((cartItem) => {
      return cartItem.id === foodToAdd.id;
    });

    if (itemExists) {
      const updatedCart = cart.map((cartItem) => {
        return cartItem.id === foodToAdd.id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem;
      });
      setCart(updatedCart);
    } else {
      const newItem = { ...foodToAdd, quantity: 1 };
      setCart([...cart, newItem]);
    }
  };

  const removeFromCart = (foodToRemove) => {
    const updateCart = cart.map((cartItem) => {
      return cartItem.id === foodToRemove.id
        ? { ...cartItem, quantity: cartItem.quantity - 1 }
        : cartItem;
    });
    const filterCart = updateCart.filter((cartItem) => {
      return cartItem.quantity > 0;
    });
    setCart(filterCart);
  };
  const getTotal = () => {
    const calcTotal = cart.reduce((acc, cur) => {
      return (acc += cur.quantity * cur.price);
    }, 0);
    setTotal(calcTotal);
  };

  const value = { cart, addToCart, removeFromCart, getTotal, total };
  return <CartContext.Provider value={value}>{children} </CartContext.Provider>;
}

//3. Create the hook
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw Error("useCart must be used within a CartContext provider");
  }
  return context;
}

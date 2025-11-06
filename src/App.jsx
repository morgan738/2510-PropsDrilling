import Foods from "./Foods/Foods";
import FOOD from "./data";
import Cart from "./Cart/Cart";
import { useState } from "react";

function App() {
  const [foods, setFoods] = useState(FOOD);
  const [cart, setCart] = useState([]);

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
  return (
    <div>
      <h1>Welcome to Crazy Good Food Stuffs</h1>
      <hr />
      <Foods foods={foods} addToCart={addToCart} />
      <hr />
      <Cart cart={cart} addToCart={addToCart} removeFromCart={removeFromCart} />
    </div>
  );
}

export default App;

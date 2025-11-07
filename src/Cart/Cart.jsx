import CartItem from "./CartItem";
import { useEffect } from "react";
import { useCart } from "../Context/CartContext";

const Cart = () => {
  const { getTotal, cart, total } = useCart();
  useEffect(() => {
    getTotal();
  });

  return (
    <div>
      {cart.length === 0 ? (
        <h3>Your cart is empty</h3>
      ) : (
        <div>
          <h3>Your Cart</h3>
          <h4>Your total is: ${total}</h4>
          {cart.map((cartItem) => {
            return (
              <div key={cartItem.id}>
                <CartItem cartItem={cartItem} />
                <hr />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Cart;

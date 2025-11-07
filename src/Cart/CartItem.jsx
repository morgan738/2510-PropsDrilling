import { useCart } from "../Context/CartContext";

const CartItem = ({ cartItem }) => {
  const { addToCart, removeFromCart } = useCart();
  return (
    <li>
      {cartItem.name} ${cartItem.price}
      <div>
        Quantity: {cartItem.quantity}
        <button
          onClick={() => {
            addToCart(cartItem);
          }}
        >
          +
        </button>
        <button
          onClick={() => {
            removeFromCart(cartItem);
          }}
        >
          -
        </button>
      </div>
    </li>
  );
};

export default CartItem;

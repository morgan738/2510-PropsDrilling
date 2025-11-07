import { useCart } from "../Context/CartContext";

const Food = ({ food }) => {
  const { addToCart } = useCart();
  return (
    <li>
      {food.name}

      <button
        onClick={() => {
          addToCart(food);
        }}
      >
        Add to cart
      </button>
    </li>
  );
};

export default Food;

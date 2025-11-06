const Food = ({ food, addToCart }) => {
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

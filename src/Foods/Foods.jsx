import Food from "./Food";

const Foods = ({ foods, addToCart }) => {
  return (
    <div>
      <ul>
        {foods.map((food) => {
          return <Food food={food} key={food.id} addToCart={addToCart} />;
        })}
      </ul>
    </div>
  );
};

export default Foods;

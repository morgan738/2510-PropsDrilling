import Food from "./Food";

const Foods = ({ foods }) => {
  return (
    <div>
      <ul>
        {foods.map((food) => {
          return <Food food={food} key={food.id} />;
        })}
      </ul>
    </div>
  );
};

export default Foods;

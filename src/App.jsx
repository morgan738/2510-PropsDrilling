import Foods from "./Foods/Foods";
import FOOD from "./data";
import Cart from "./Cart/Cart";
import { useState } from "react";

function App() {
  const [foods, setFoods] = useState(FOOD);

  return (
    <div>
      <h1>Welcome to Crazy Good Food Stuffs</h1>
      <hr />
      <Foods foods={foods} />
      <hr />
      <Cart />
    </div>
  );
}

export default App;

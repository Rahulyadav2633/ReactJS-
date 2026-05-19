import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  let [counter, setCounter] = useState(0);

  const addValue = () => {
    console.log("clicked", counter);

    if (counter < 25) {
      setCounter(counter + 1);
    } else {
      console.log("Counter cannot go beyond 25");
    }
  };

  const removeValue = () => {
    if (counter > 0) {
      setCounter(counter - 1);
    } else {
      console.log("Counter cannot go below 0");
    }
  }; 
  
  return (
    <>
      <h1>Counter updation</h1>
      <h2>Rahul</h2>
      <h2>Counter value : {counter}</h2>

      <button onClick={addValue}>add value {counter}</button>
      <br />
      <button onClick={removeValue}>remove value {counter}</button>
      <footer>counter is : {counter}</footer>
    </>
  );
}

export default App;

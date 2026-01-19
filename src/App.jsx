import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./index.css";
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  //console.log(useState);

  //Make a state variable
  const [num, setNum] = useState(0);

  //num is initial value which is zero
  //setNum is function to update the vaue of num
  //useState is hook that is used to use state variable because state variable can not directly change in UI thats y we use useState

  //console.log(num);
  //console.log(setNum);
  function addValue() {
    setNum(num + 1);
  }
  function subValue() {
    setNum(num - 1);
    if (num == 0) {
      setNum(0);
    }
  }
  function restart() {
    setNum(0);
  }
  return (
    <>
      {/* <div>{num}</div>
      <button onClick={() => addValue()}>+</button>
      <button onClick={() => subValue()} disabled={num == 0}>
        -
      </button>
      <button onClick={() => restart()}>Restart</button> */}
      {/* <div className="counter-container">
  <div className="counter-value">{num}</div>

  <button className="counter-btn btn-add" onClick={addValue}>
    +
  </button>

  <button
    className="counter-btn btn-sub"
    onClick={subValue}
    disabled={num === 0}
  >
    -
  </button>

  <button className="counter-btn btn-reset" onClick={restart}>
    Restart
  </button>
</div> */}
<div>{num}</div>
      <div className="button-container">
        <button onClick={addValue}>+ </button>
        <button onClick={subValue} disabled={num === 0}>- </button>
        <button onClick={restart}>Restart</button>
      </div>
    </>
  );
}

export default App;

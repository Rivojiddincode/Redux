import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, reset} from "./slice/counterSlice"
const Counter = () => {
    const count = useSelector((state) => state.counter.count)
    const dispatch  = useDispatch();

  return (
    <div>
<h1>Counter: {count}</h1>
<button  onClick={() => dispatch(increment())}>Qo'shish</button>
<button onClick={() => dispatch(decrement())}>Ayrish</button>
<button onClick={() => dispatch(reset())}>Reset</button>
    </div>
  );
};

export default Counter;

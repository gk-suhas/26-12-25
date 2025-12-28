import { useState } from "react";

const CustomHooks=()=>{
  const[count,setCount]=useState(0)
  const increment=()=>setCount(count+1)
  const decrement=()=>setCount(count-1)
  const reset=()=>setCount(0)
  return {count,decrement,increment,reset}
}

function App(){
  const {count,increment,decrement,reset}=CustomHooks()
  return(
    <>
    <h1>{count}</h1>
    <button onClick={increment}>+</button>
    <button onClick={decrement}>-</button>
    <button onClick={reset}>reset</button>
    </>
  )
}

export default App
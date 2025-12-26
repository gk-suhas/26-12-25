import React from 'react'
import { useDispatch,useSelector } from 'react-redux'
import { increment,decrement,reset } from './CounterSlice'
function App() {
  const count=useSelector((state)=>state.counter.value)
  const dispatch=useDispatch()
  return (
    <>
    <h1>{count}</h1>
    <button onClick={()=>dispatch(increment())}>+</button>
    <button onClick={()=>dispatch(decrement())}>-</button>
    <button onClick={()=>dispatch(reset())}>reset</button>
    </>
  )
}

export default App
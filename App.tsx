import React,{useReducer} from 'react'

function App() {
  const[state,dispatch]=useReducer(reducer,{count:0})
  return (
    <>
    <h1>{state.count}</h1>
    <button onClick={()=>dispatch({type:"increment"})}>+</button>
    <button onClick={()=>dispatch({type:"decrement"})}>-</button>
    <button onClick={()=>dispatch({type:"reset"})}>0</button>
    </>
  )
}

export default App


const reducer=(state,action)=>{
    switch(action.type){
      case "increment": return {count:state.count+1}
      case "decrement":return {count:state.count-1}
      case "reset":return {count:0}
    }
}

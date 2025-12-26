import React,{useState,useRef} from 'react'

function App() {
  const[count,setCount]=useState(0)
  const ref=useRef(0)
  console.log(ref.current);
  
  return (
    <>
    <h1>{count}  {ref.current} </h1>
    <button onClick={()=>setCount(count+1)} >count</button>
    <button onClick={()=>ref.current+=1}>ref</button>
    </>
  )
}

export default App
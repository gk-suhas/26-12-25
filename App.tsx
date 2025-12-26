import React ,{useState,useMemo} from 'react'

function App() {
  const[count,setCount]=useState(0)
  const[dark,setDark]=useState(false)
  const heavy=useMemo(()=>{
    console.log("heavy");
    return count*2;
  },[count])
  return (
    <>
      <h1>{count} {heavy} </h1>
      <button onClick={()=>setCount(count+1)}>+</button>
      <button onClick={()=>setDark(!dark)}>theme</button>
    </>
  )
}

export default App
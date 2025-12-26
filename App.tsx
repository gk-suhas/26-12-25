import React,{useCallback,memo,useState} from 'react'

const Child=memo(({onClick})=>{
  console.log("Child rendered");
  return <button onClick={onClick}>child button</button>
})

export default function App(){
  const[count,setCount]=useState(0)
  const handleClick=useCallback(()=>{
    alert("child button clicked")
  },[count])

  return(
    <>
    <h2>{count}</h2>
    <button onClick={()=>setCount(count+1)}>+</button>
    <Child onClick={handleClick} />
    </>
  )
}
import React,{lazy,Suspense} from 'react'
const Lazy=lazy(()=>import('./Lazy'))
function App() {
  const[show,setShow]=React.useState(false)
  return (
    <>
    <button onClick={()=>setShow(!show)}>show</button>
    <Suspense fallback="loading">
      {show && <Lazy/>}
    </Suspense>
    </>
  )
}

export default App
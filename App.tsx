import { useRef,useImperativeHandle,forwardRef } from "react";

const CustomInput=forwardRef((props,ref)=>{
  const inputRef=useRef()
  useImperativeHandle(ref,()=>({
    focus(){
      inputRef.current.focus()
    },
    clear(){
      inputRef.current.value=""
    }
  }))
  return <input type="text" ref={inputRef} />
})

function App(){
  const inputRef=useRef()
  return(
    <>
    <CustomInput ref={inputRef} />
    <button onClick={()=>inputRef.current.focus()}>focus</button>
    <button onClick={()=>inputRef.current.clear()}>clear</button>
    </>
  )
}
export default App
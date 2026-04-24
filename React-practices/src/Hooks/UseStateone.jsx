import React, { useState } from 'react'

const UseStateone = () => {

    const [count,setCount]=useState(0)
    console.log(count);//0

    function increase(){
         // setcount("put the logic here that i need to change in count state")
         setCount(count+1);
    }

    function decrease(){
        setCount(count-1)
    }
    function reset(){
        setCount(0)
    }

    
  return (
    <> 
    <div> UseStateone</div>
    
   </> 
  )
}

export default UseStateone

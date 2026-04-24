import React, { useState } from 'react'

const UseEffect = () => {

    const {count,setCount}=useState(0)
    const {countTwo,setCountTwo}=useState(0);

    // useEffect(() =>{
    //     //mounting
    //     return() => {
    //         //unmouting
    //     }
    // },[updating]
  return (
    <>
    <div>UseEffect</div>
    <h1>Count1:{count}</h1>
    <button onClick={()=>setCount(count+1)}>Click</button>
    <h2>Count2:{countTwo}</h2>
    <button onClic={()=>>k</button>
    
    </> 
  )
}



export default UseEffect

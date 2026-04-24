import React from 'react'
import Child from './Child'

const Parent = () => {
    const fullname="Hamza Ali Hazari"

    function Alert(){
        alert("Hosla Endhan Badla")
    }
  return (
    <>

    <div>Parent</div>
    <h1>Rendered in Parent comp:{fullname}</h1>
    < Child name={fullname} alert={Alert}/>
    </>
  )
}

export default Parent

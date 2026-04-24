import React from 'react'

const Ternary = () => {

    const isLoggedin=false
    // condition? "true":"false"

  return (
    <>
    <div>
      Ternary
    </div>
    {isLoggedin?
    <div>
    <h1>"Welcome to dashboard"</h1>
    <p>You can access the course</p>
    </div>    
   
    :"Please Login"}
  
    </>
    
  )
}

export default Ternary

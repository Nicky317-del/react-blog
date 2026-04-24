import React from 'react'
import Ifelse from './ConditionalRendering/Ifelse'
import Ternary from './ConditionalRendering/Ternary'
import UseStateone from './Hooks/UseStateone'
import ShowHide from './Hooks/ShowHide'
import DarkLight from './Hooks/DarkLight'

const App = () => {
  return (
    <div>
      <Ifelse/>
      <Ternary/>
      <UseStateone/>
      <ShowHide/>
      <DarkLight/>
      
      </div>
  )
}

export default App

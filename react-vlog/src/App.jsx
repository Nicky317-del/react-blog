// import React from 'react'
// import { BrowserRouter, Link } from 'react-router-dom'
// // import Home from


// const App = () => {
//   return (
//     <div>
//       <BrowserRouter>

//       <Link to="/">Home</Link>
//       <Link to="/bollywood">Bollywood</Link>
//       <Link to="/hollywood">Hollywood</Link>
//       <Link to="/tech">Technology</Link>
//       <Link to="/fitness">Fitness</Link>
//       <Link to="/food">Food</Link>

      
      
      
//       <Routes>
//         <Route path="/" element={<Home/>}/>
//         <Route path="/bollywood" element={<Bollywood/>}/>
//         <Route path="/hollywood"element={<Technology/>}/>
//         <Route path="/fitness" element={<Fitness/>}/>
//         <Route path="/food" element={<Food/>}/>

//       </Routes>
      
      
//       </BrowserRouter>
//     </div>
//   )
// }

// export default App


import React from 'react'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import Bollywood from './components/Bollywood'
import Food from './components/Food'
import Hollywood from './components/Hollywood'
import Home from './components/Home'
import Fitness from './components/Fitness'
import Technology from './components/Technology'
import Navbar from './components/Navbar'
import Details from './components/Details'

const  App = () => {
  return (
    <div>
      <BrowserRouter>
      
       <Navbar/>
      
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/bollywood" element={<Bollywood/>}/>
        <Route path="/hollywood" element={<Hollywood/>}/>
        <Route path="/tech" element={<Technology/>}/>
        <Route path="/fitness" element={<Fitness/>}/>
        <Route path="/food" element={<Food/>}/>
        <Route path="/post/:id" element={<Details/>}/>

      </Routes>

      </BrowserRouter>
    </div>
  )
}

export default  App

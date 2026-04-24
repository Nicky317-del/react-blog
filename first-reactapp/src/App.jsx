import React from "react";
// import Navmenu from "./Navmenu";
// import HeroSection from "./"
// const App = () => {
//   const value=0;
//   return (
//     <>
//     <Navmenu/>
  
    
    
    
//     </>
//   )
// }
// export default App

import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import Features from "./components/Features";
import Testimionals from "./components/Testimionals";
import Footer from "./components/Footer";
import Parent from "./props/Parent";

function App() {
  return (

    <>// render
    <Parent/>
      <Navbar />
      <HeroSection />
      <Features />
      <Testimionals />
      <Footer />
    </>
  );
}

export default App;
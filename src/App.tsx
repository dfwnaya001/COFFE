import { Routes, Route, BrowserRouter } from "react-router-dom";
import { Navbar } from "./component";
import Home from "./pages/Home";
import About from "./pages/About";
import Menu from "./pages/Menu";
import Contacts from "./pages/Contact";

function App() {

  

  return (
    <>
    <BrowserRouter>
      <Navbar />
      <Routes>
          <Route path="/" element={<Home />}/>
          <Route path="/about" element={<About />}/>
          <Route path="/menu" element={<Menu />}/>
          <Route path="/contacts" element={<Contacts />}/>
      </Routes>
    </BrowserRouter>
    
    </>
  )
}

export default App

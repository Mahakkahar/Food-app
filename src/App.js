import React from "react";
import { BrowserRouter as Router, Routes, Route} from "react-router-dom";
import Home from "./pages/Home/Home";
import FeedbackForm from "./pages/feedback";
import AboutPage from "./pages/About";
import Section6 from "./pages/Section/Section6";
import Menu from "./pages/Menu";
import Shop from "./pages/Shop"
import ContactUs from "./pages/ContactUs";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<AboutPage/>}/>
        <Route path="/menu" element={<Menu/>}/>
        <Route path="/shop" element={<Shop/>}/>
        <Route path="/contact" element={<ContactUs/>}/>
        <Route path="/feedback" element={<FeedbackForm/>}/>
        
      </Routes>
    </Router>
  );
}

export default App;

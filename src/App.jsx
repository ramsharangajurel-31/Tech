import { Routes, Route } from "react-router-dom";
import NavBar from "./components/layout/NavBar";
import "../src/style/style.css"

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Technology from "./pages/Technology";
import Blog from "./pages/Blog";



export default function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path ="/services" element={<Services />} />
        <Route path ="/technology" element={<Technology />} />

        <Route path ="/blogs" element={<Blog />} />

      </Routes>
    </>
  );
}
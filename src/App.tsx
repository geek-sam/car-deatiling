import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Homepage from "./pages/index";
// import Menu from "./pages/menu";
// import Contact from "./pages/contact";
// import About from "./pages/about";

/* =========================================
   APP ROUTER
========================================= */

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Homepage />} />
          {/* <Route path="/menu" element={<Menu />} /> */}
          {/* <Route path="/contact" element={<Contact />} /> */}
          {/* <Route path="/about" element={<About />} /> */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

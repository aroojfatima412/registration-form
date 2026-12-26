import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import StudentRegistration from "./pages/StudentRegistration";
import Footer from "./components/Footer";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<StudentRegistration />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;

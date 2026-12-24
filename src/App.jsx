
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Doctors from "./pages/Doctors";
import Book from "./pages/Book";
import './App.css'

function App() {


  return (
   <div dir="rtl">
    <Navbar/> 
<main>
  <Routes>
 <Route path="/" element={<Home />} />
          <Route path="/doctors" element={<Doctors/>} />
          <Route path="/book" element={<Book />} />
          <Route path="*" element={<h2 className="center">الصفحة غير موجودة</h2>} />
  </Routes>
</main>
      <Footer />

   </div>
  )
}

export default App

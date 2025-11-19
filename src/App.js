import Navbar from "./components/Navbar";
import Home from "./Pages/Home.js";
import AddProductPage from "./Pages/AddProductPage.js";
import UpdateProductPage from "./Pages/UpdateProductPage.js";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";


function App() {
  return (
    <Router>
      {/* Navbar ALWAYS visible */}
      <Navbar />

      {/* Page Content */}
      <div style={{ padding: "20px" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add" element={<AddProductPage />} />
          <Route path="/update/:id" element={<UpdateProductPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

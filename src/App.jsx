import { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./Pages/Home";
import Error from "./Pages/Error";
import Previous from "./Pages/Previous";
import Navbar from "./components/ui/Navbar";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/previous" element={<Previous />} />
        <Route path="*" element={<Error />} />
      </Routes>
    </>
  );
}

export default App;

import "./App.css";
import { Routes, Route } from "react-router-dom";

import { Home } from "./components/Page/Home/Home.jsx";
import Dashboard from "./components/Page/Dashboard/Dashboard.jsx";
import { About } from "./components/Page/About/About.jsx";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </>
  );
}

export default App;

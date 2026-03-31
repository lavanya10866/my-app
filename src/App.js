import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login.js";
import Dashboard from "./pages/Dashboard.js";
import Locations from "./pages/Location.js";
import LockMapping from "./pages/LockMapping.js";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/locations" element={<Locations />} />
        <Route path="/locks" element={<LockMapping />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
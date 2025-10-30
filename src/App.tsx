import Home from "./pages";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
    <Router>
      <Home />
      <Routes>
        {/* <Route path="/home" element={<Home />} /> */}
      </Routes>
      </Router>
    </>
  );
}

export default App;

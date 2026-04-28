import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./router/Home";
import Detail from "./router/Detail";
import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/movie/:id" element={<Detail />}></Route>
      </Routes>
    </Router>
  );
}

export default App;
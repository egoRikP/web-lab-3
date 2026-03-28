import "./App.css";
import NavigationBar from "../src/components/NavigationBar.js";
import Footer from "../src/components/Footer.js";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <Router>
      <div className="App">
        <NavigationBar />

        <Routes>
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;

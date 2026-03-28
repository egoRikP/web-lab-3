import "./App.css";
import NavigationBar from "../src/components/NavigationBar.js";
import Footer from "../src/components/Footer.js";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { MainPage } from "./pages/MainPage.js";
import { DataProvider } from "./context/DataContext.js";
import { LoginPage } from "./pages/LoginPage.js";

function App() {
  return (
    <DataProvider>
      <Router>
        <div className="App">
          <NavigationBar />
          <Routes>
            <Route path="/" element={<MainPage />} />
            <Route path="/login" element={<LoginPage />} />
          </Routes>
          <Footer />
        </div>
      </Router>
    </DataProvider>
  );
}

export default App;

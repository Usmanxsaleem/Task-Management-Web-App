// Import routing tools from react-router
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Import pages and components
import Todos from "./pages/Todos";
import Contact from "./pages/Contact";
import Navbar from "./components/Navbar";
//for checking the commits
function App() {
  return (
    // BrowserRouter enables routing in the app
    <BrowserRouter>

      {/* Navbar will be visible on all pages */}
      <Navbar />

      {/* Define routes */}
      <Routes>
        {/* When URL = /todos → show Todos page */}
        <Route path="/todos" element={<Todos />} />

        {/* When URL = /contact → show Contact page */}
        <Route path="/contact" element={<Contact />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;
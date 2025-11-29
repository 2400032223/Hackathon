import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import AddIdea from "./pages/AddIdea.jsx";
import Profile from "./pages/Profile.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/add-idea" element={<AddIdea />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
          </div>
          <footer className="border-t border-slate-200 bg-white">
            <div className="container py-3 text-[11px] text-slate-500 flex flex-col sm:flex-row justify-between gap-1">
              <span>
                © {new Date().getFullYear()} Home Upgrade Hub – Mini Project
              </span>
              <span>
                Covers: UI/UX • Routing • Auth • CRUD • LocalStorage • Axios •
                Individual Contribution
              </span>
            </div>
          </footer>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;


import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Footer from "./components/Footer";
import Home from './components/pages/Home';
import Login from './components/pages/Login';
import Signup from './components/pages/Signup';
import Admin from './components/pages/Admin';

import UserProfile from "./components/pages/UserProfile";
import UploadPage from "./components/UploadPage";
import PredictionPage from "./components/PredictionPage";
import HistoryPage from "./components/HistoryPage";
import CropDiary from "./components/CropDiary";
import CommunityForum from "./components/CommunityForum";
import Settings from "./components/Settings";

function AppContent() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow">
        <Routes>
  <Route path="/" element={<Home />} />        
  <Route path="/login" element={<Login />} />
  <Route path="/signup" element={<Signup />} />
  <Route path="/admin" element={<Admin />} />  
  <Route path="/upload" element={<UploadPage />} />
  <Route path="/prediction" element={<PredictionPage />} />
  <Route path="/history" element={<HistoryPage />} />
  <Route path="/profile" element={<UserProfile />} />
  <Route path="/diary" element={<CropDiary />} />
  <Route path="/forum" element={<CommunityForum />} />
  <Route path="/settings" element={<Settings />} />
</Routes>

      </main>

      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;

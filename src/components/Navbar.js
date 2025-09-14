import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-green-700 text-white p-4 flex justify-between items-center">
      <h1 className="font-bold text-xl">🌱 CropCare</h1>
      <div className="space-x-4">
        <Link to="/">Home</Link>
        <Link to="/upload">Upload</Link>
        <Link to="/history">History</Link>
        <Link to="/diary">Diary</Link>
        <Link to="/forum">Forum</Link>
        <Link to="/profile">Profile</Link>
        <Link to="/login">Login</Link>       {/* added */}
        <Link to="/signup">Signup</Link>     {/* added */}
      </div>
    </nav>
  );
}

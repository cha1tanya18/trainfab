import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { FaUserCircle } from "react-icons/fa";
// import { FaUserCircle } from "react-icons/fa";

function Navbar() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const isLoggedIn = localStorage.getItem("isLoggedIn");

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center">
      
      {/* Logo */}
      <h1 className="text-xl font-bold">🚗 Smart Parking</h1>

      {/* Links */}
      <div className="flex items-center gap-6">
        <Link to="/" className="hover:text-green-400">Home</Link>
        <Link to="/services" className="hover:text-green-400">Services</Link>

        {/* If NOT logged in */}
        {!isLoggedIn && (
          <Link to="/login" className="hover:text-green-400">Login</Link>
        )}

        {/* If logged in → show profile */}
        {isLoggedIn && (
          <div className="relative">
            
        <button
  onClick={() => setOpen(!open)}
  className="text-2xl text-white"
>
  <FaUserCircle size={28} />
</button>

            {/* Dropdown */}
            {open && (
              <div className="absolute right-0 mt-2 bg-white text-black rounded-lg shadow-lg w-40">
                
                <button
                  onClick={() => {
                    navigate("/profile");
                    setOpen(false);
                  }}
                  className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                >
                  Profile
                </button>

                <button
                  onClick={handleLogout}
                  className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                >
                  Logout
                </button>

              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
import React, { useContext, useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { FaHome, FaCloudSun, FaSignInAlt, FaUserPlus, FaSignOutAlt, FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const { token, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // --- CUSTOMIZATION POINT ---
  // Change the background color here.
  // For example, use 'bg-slate-800' for a dark gray, 'bg-indigo-900' for a deep blue, etc.
  const baseBgColor = 'bg-slate-800'; // Changed from 'bg-black'

  const handleLogout = () => {
    logout();
    navigate('/login');
    setIsMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Dynamic classes for the navbar's background
  const navBarClasses = `
    sticky top-0 z-50 transition-all duration-300 ease-in-out
    ${isScrolled
      ? `${baseBgColor} bg-opacity-70 backdrop-blur-lg shadow-xl`
      : `${baseBgColor} bg-opacity-30 backdrop-blur-md`
    }
  `;

  const navLinkClasses = "flex items-center hover:text-yellow-300 transition-all duration-300 ease-in-out transform hover:-translate-y-1";
  const mobileNavLinkClasses = "flex items-center text-white hover:text-yellow-300 block px-3 py-2 rounded-md text-base font-medium";
  const ctaButtonClasses = "bg-blue-500 px-4 py-2 rounded-full hover:bg-blue-600 transition-colors duration-300 flex items-center shadow-lg transform hover:scale-105";
  const logoutButtonClasses = "bg-red-500 px-4 py-2 rounded-full hover:bg-red-600 transition-colors duration-300 flex items-center shadow-lg transform hover:scale-105";

  return (
    <nav className={navBarClasses}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4 text-white">
          <Link to="/" className="text-2xl font-bold flex items-center">
            <FaCloudSun className="mr-2 text-yellow-300" />
            Weather App
          </Link>
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className={navLinkClasses} onClick={closeMobileMenu}>
              <FaHome className="mr-1" /> Home
            </Link>
            {token ? (
              <>
                <Link to="/dashboard" className={navLinkClasses} onClick={closeMobileMenu}>
                  <FaCloudSun className="mr-1" /> Dashboard
                </Link>
                <button onClick={handleLogout} className={logoutButtonClasses}>
                  <FaSignOutAlt className="mr-1" /> Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className={navLinkClasses} onClick={closeMobileMenu}>
                  <FaSignInAlt className="mr-1" /> Login
                </Link>
                <Link to="/register" className={ctaButtonClasses} onClick={closeMobileMenu}>
                  <FaUserPlus className="mr-1" /> Sign Up
                </Link>
              </>
            )}
          </div>
          <div className="md:hidden flex items-center">
            <button onClick={toggleMobileMenu} className="text-white focus:outline-none">
              {isMobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>
        </div>
      </div>
      {/* Mobile Menu */}
      <div className={`md:hidden ${isMobileMenuOpen ? 'max-h-screen' : 'max-h-0'} overflow-hidden transition-all duration-500 ease-in-out`}>
        <div className="bg-slate-700 bg-opacity-50 backdrop-blur-md px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {/* Mobile links here */}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

export const Navigation: React.FC = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  
  const isActive = (path: string) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  useEffect(() => {
    let ticking = false;
    
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollY = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
          setIsScrolled(scrollY > 50);
          ticking = false;
        });
        ticking = true;
      }
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <img
              src="/images/home logo.svg"
              alt="Reethigifts Logo"
              className="flex-shrink-0 w-8 h-8 lg:w-10 lg:h-10 transition-transform duration-300 ease-in-out group-hover:scale-105"
            />
            <span
              className={`${isScrolled ? 'text-gray-900' : 'text-white'} text-xl lg:text-2xl font-semibold transition-colors duration-300`}
              style={{ fontFamily: "Roboto, sans-serif" }}
            >
              Reethigifts
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-8">
            <Link
              to="/"
              className={`${isScrolled ? 'text-gray-700 hover:text-[#587A33]' : 'text-white hover:text-gray-200'} text-base font-medium transition-all duration-300 py-2 relative ${
                isActive("/") ? `${isScrolled ? 'text-[#587A33]' : 'text-white'} after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 ${isScrolled ? 'after:bg-[#587A33]' : 'after:bg-white'}` : ""
              }`}
              style={{ fontFamily: "Roboto, sans-serif" }}
            >
              Home
            </Link>
            <Link
              to="/gifts"
              className={`${isScrolled ? 'text-gray-700 hover:text-[#587A33]' : 'text-white hover:text-gray-200'} text-base font-medium transition-all duration-300 py-2 relative ${
                isActive("/gifts") ? `${isScrolled ? 'text-[#587A33]' : 'text-white'} after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 ${isScrolled ? 'after:bg-[#587A33]' : 'after:bg-white'}` : ""
              }`}
              style={{ fontFamily: "Roboto, sans-serif" }}
            >
              Gifts
            </Link>
            <Link
              to="/events"
              className={`${isScrolled ? 'text-gray-700 hover:text-[#587A33]' : 'text-white hover:text-gray-200'} text-base font-medium transition-all duration-300 py-2 relative ${
                isActive("/events") ? `${isScrolled ? 'text-[#587A33]' : 'text-white'} after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 ${isScrolled ? 'after:bg-[#587A33]' : 'after:bg-white'}` : ""
              }`}
              style={{ fontFamily: "Roboto, sans-serif" }}
            >
              Events
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className={`lg:hidden ${isScrolled ? 'text-gray-700' : 'text-white'} p-2 rounded-md hover:bg-black/10 transition-colors duration-300`}
            aria-label="Toggle mobile menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>

          {/* Phone Number */}
          <a
            href="tel:+919958100762"
            className={`hidden md:flex items-center gap-2 ${isScrolled ? 'text-gray-700 hover:text-[#587A33]' : 'text-white hover:text-gray-200'} no-underline transition-all duration-300 ease-in-out cursor-pointer group`}
            title="Call us at +91 9958100762"
          >
            <img
              src="/images/Phone logo.svg"
              alt="Phone Logo"
              className="flex-shrink-0 w-5 h-5 lg:w-6 lg:h-6 transition-transform duration-300 ease-in-out group-hover:scale-105"
            />
            <span
              className="text-sm lg:text-base font-medium"
              style={{ fontFamily: "Roboto, sans-serif" }}
            >
              +91 9958100762
            </span>
          </a>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-md border-t border-gray-200">
          <div className="px-6 py-4 space-y-2">
            <Link
              to="/"
              onClick={closeMobileMenu}
              className={`block text-gray-700 text-base font-medium transition-all duration-300 hover:text-[#587A33] py-3 px-2 rounded-md ${
                isActive("/") ? "bg-[#587A33]/10 text-[#587A33] border-l-4 border-[#587A33]" : "hover:bg-gray-50"
              }`}
              style={{ fontFamily: "Roboto, sans-serif" }}
            >
              Home
            </Link>
            <Link
              to="/gifts"
              onClick={closeMobileMenu}
              className={`block text-gray-700 text-base font-medium transition-all duration-300 hover:text-[#587A33] py-3 px-2 rounded-md ${
                isActive("/gifts") ? "bg-[#587A33]/10 text-[#587A33] border-l-4 border-[#587A33]" : "hover:bg-gray-50"
              }`}
              style={{ fontFamily: "Roboto, sans-serif" }}
            >
              Gifts
            </Link>
            <Link
              to="/events"
              onClick={closeMobileMenu}
              className={`block text-gray-700 text-base font-medium transition-all duration-300 hover:text-[#587A33] py-3 px-2 rounded-md ${
                isActive("/events") ? "bg-[#587A33]/10 text-[#587A33] border-l-4 border-[#587A33]" : "hover:bg-gray-50"
              }`}
              style={{ fontFamily: "Roboto, sans-serif" }}
            >
              Events
            </Link>
            <div className="pt-4 border-t border-gray-200">
              <a
                href="tel:+919958100762"
                className="flex items-center gap-2 text-gray-700 hover:text-[#587A33] no-underline transition-all duration-300 py-2 px-2"
                title="Call us at +91 9958100762"
              >
                <img
                  src="/images/Phone logo.svg"
                  alt="Phone Logo"
                  className="flex-shrink-0 w-5 h-5"
                />
                <span
                  className="text-sm font-medium"
                  style={{ fontFamily: "Roboto, sans-serif" }}
                >
                  +91 9958100762
                </span>
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

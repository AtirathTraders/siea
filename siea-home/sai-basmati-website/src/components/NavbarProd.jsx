import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import Logo from '../assets/logo.png';

const NavbarProd = ({ searchProducts, showProductsPage, showProfilePanel }) => {
  const { t, setLanguage } = useLanguage();
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);
  const menuRef = useRef(null);
  const hamburgerRef = useRef(null);
  const languageRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';
  const isTransport = location.pathname === '/transport';

  // Toggle mobile navigation
  const toggleNav = () => {
    setIsNavOpen(!isNavOpen);
    
    // Toggle body scroll prevention
    if (!isNavOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  };

  // Handle go home with internal navigation
  const handleGoHome = () => {
    if (!isHome) {
      navigate('/');
    }
    if (isNavOpen) {
      setIsNavOpen(false);
      document.body.style.overflow = 'auto';
    }
  };

  // Handle transport navigation
  const handleGoTransport = () => {
    if (!isTransport) {
      navigate('/transport');
    }
    if (isNavOpen) {
      setIsNavOpen(false);
      document.body.style.overflow = 'auto';
    }
  };

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        isNavOpen && 
        menuRef.current && 
        !menuRef.current.contains(event.target) &&
        hamburgerRef.current &&
        !hamburgerRef.current.contains(event.target)
      ) {
        toggleNav();
      }
      
      // Close language dropdown when clicking outside
      if (
        showLanguageDropdown &&
        languageRef.current &&
        !languageRef.current.contains(event.target)
      ) {
        setShowLanguageDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isNavOpen, showLanguageDropdown]);

  // Close menu when window is resized to desktop size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768 && isNavOpen) {
        setIsNavOpen(false);
        document.body.style.overflow = 'auto';
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isNavOpen]);

  // Clean up on component unmount
  useEffect(() => {
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  const toggleLanguageDropdown = () => {
    setShowLanguageDropdown(!showLanguageDropdown);
  };

  const handleLanguageSelect = (lang) => {
    setLanguage(lang);
    setShowLanguageDropdown(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo-title" onClick={handleGoHome}>
        <img src={Logo} alt="Logo" className="navbar-logo" />
        <h1 className="navbar-title">SIEA</h1>
      </div>

      <div className="navbar-right">
        <div className="search-container">
          <input
            id="searchInput"
            type="text"
            placeholder={`${t('products')}...`}
            className="search-input"
            onChange={(e) => searchProducts(e.target.value)}
          />
        </div>

        <button
          ref={hamburgerRef}
          className="hamburger-btn"
          onClick={toggleNav}
          aria-label="Toggle menu"
          aria-expanded={isNavOpen}
        >
          <span className="hamburger-icon">
            <span className={`hamburger-line ${isNavOpen ? 'open' : ''}`}></span>
            <span className={`hamburger-line ${isNavOpen ? 'open' : ''}`}></span>
            <span className={`hamburger-line ${isNavOpen ? 'open' : ''}`}></span>
          </span>
        </button>
      </div>

      {/* Mobile menu backdrop */}
      <div className={`navbar-backdrop ${isNavOpen ? 'open' : ''}`} onClick={toggleNav}></div>

      <div ref={menuRef} className={`navbar-menu ${isNavOpen ? 'open' : ''}`}>
        <button
          className={`nav-btn ${isHome ? 'active' : ''}`}
          onClick={handleGoHome}
          aria-current={isHome ? 'page' : undefined}
        >
          <span className="icon">&#8962;</span>
          <span>{t('home')}</span>
        </button>

        <button className="nav-btn" onClick={showProductsPage}>
          <span>{t('products')}</span>
        </button>

        <button
          className={`nav-btn ${isTransport ? 'active' : ''}`}
          onClick={handleGoTransport}
          aria-current={isTransport ? 'page' : undefined}
        >
          <span className="icon">&#128666;</span>
          <span>{t('transport')}</span>
        </button>

        <button className="nav-btn profile-btn" onClick={showProfilePanel}>
          <span className="icon">&#128100;</span>
          <span>{t('profile')}</span>
        </button>

        {/* Language dropdown positioned after profile button */}
        <div ref={languageRef} className="language-dropdown-container">
          <button className="language-btn" onClick={toggleLanguageDropdown}>
            <span className="icon">&#127760;</span>
            <span>{t('language')}</span>
            <svg
              className={`dropdown-arrow ${showLanguageDropdown ? 'open' : ''}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {showLanguageDropdown && (
            <div className="language-menu">
              <div className="language-item" onClick={() => handleLanguageSelect('en')}>English</div>
              <div className="language-item" onClick={() => handleLanguageSelect('te')}>తెలుగు</div>
              <div className="language-item" onClick={() => handleLanguageSelect('hi')}>हिन्दी</div>
              <div className="language-item" onClick={() => handleLanguageSelect('ur')}>اردو</div>
              <div className="language-item" onClick={() => handleLanguageSelect('es')}>Español</div>
              <div className="language-item" onClick={() => handleLanguageSelect('fr')}>Français</div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default NavbarProd;
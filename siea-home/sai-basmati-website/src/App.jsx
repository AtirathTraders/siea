import React, { useState, useEffect } from "react";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import NavbarProd from "./components/NavbarProd";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Products from "./pages/Products";
import PriceTrends from "./pages/PriceTrends";
import Prices from "./pages/Prices";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import GoldenRiceAnimation from "./components/GoldenRiceAnimation";
import Logo from "./assets/logo.png";
import Register from "./components/Register";
import Login from "./components/Login";
import ProductApp from "./components/ProductApp";
import ProfilePanel from "./components/ProfilePanel";
import Feedback from "./pages/Feedback";
import Contact from "./components/Contact";
import Service from "./components/Service";
import Blog from "./components/Blog";
import Transport from "./components/Transport";
import ForgotPassword from "./components/ForgotPassword";

function ScrollToHash() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          const scrollTo =
            id === "footer" ? document.body.scrollHeight : element.offsetTop - 100;
          window.scrollTo({ top: scrollTo, behavior: "smooth" });
        }
      }, 100);
    }
  }, [location]);

  return null;
}

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();

  // load profile from localStorage (null if not present)
  const [profile, setProfile] = useState(() => {
    try {
      const s = localStorage.getItem("profile");
      return s ? JSON.parse(s) : null;
    } catch {
      return null;
    }
  });

  // keep localStorage in sync when profile changes
  useEffect(() => {
    try {
      if (profile) localStorage.setItem("profile", JSON.stringify(profile));
      else localStorage.removeItem("profile");
    } catch (e) {
      /* ignore storage errors */
    }
  }, [profile]);

  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNavOpen, setIsNavOpen] = useState(false);

  const handleLogout = () => {
    setProfile(null);
    setIsProfileOpen(false);
    localStorage.removeItem("profile");
  };

  const openProfilePanel = () => setIsProfileOpen(true);
  const closeProfilePanel = () => setIsProfileOpen(false);

  const searchProducts = (query) => {
    console.log("Search products:", query);
  };

  const showProductsPage = () => navigate("/Products-All");
  const goHome = () => navigate("/");
  const toggleNav = (open) => setIsNavOpen(open);
  const isProductsPage = location.pathname === "/Products-All";

  return (
    <div className="tw-relative tw-min-h-screen tw-flex tw-flex-col">
      <div className="tw-fixed tw-inset-0 -tw-z-10">
        <GoldenRiceAnimation />
      </div>

      <div className="tw-fixed tw-inset-0 tw-flex tw-items-center tw-justify-center -tw-z-10 pointer-events-none">
        <img
          src={Logo}
          alt="Company Logo"
          className="tw-w-72 tw-h-72 md:tw-w-[28rem] md:tw-h-[28rem] lg:tw-w-[34rem] lg:tw-h-[34rem] tw-opacity-90"
        />
      </div>

      <div className="tw-flex tw-flex-col tw-min-h-screen tw-backdrop-blur-sm tw-bg-black/20 tw-text-white">
        {isProductsPage ? (
          <NavbarProd
            searchProducts={searchProducts}
            showProductsPage={showProductsPage}
            showProfilePanel={openProfilePanel}
            goHome={goHome}
            isNavOpen={isNavOpen}
            toggleNav={toggleNav}
          />
        ) : (
          <Navbar
            profile={profile}
            onProfileClick={openProfilePanel}
            handleLogout={handleLogout}
          />
        )}

        <ScrollToHash />

        <main className="tw-flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/market-rates" element={<Prices />} />
            <Route path="/trends" element={<PriceTrends />} />
            <Route path="/feedback" element={<Feedback />} />
            <Route path="/about" element={<About />} />
            <Route path="/Products-All" element={<ProductApp />} />
            <Route path="/register" element={<Register setProfile={setProfile} />} />
            <Route path="/login" element={<Login setProfile={setProfile} />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/service" element={<Service />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/transport" element={<Transport />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />

        <ProfilePanel
          isOpen={isProfileOpen}
          profile={profile}
          setProfile={setProfile}
          onClose={closeProfilePanel}
          onLogout={handleLogout}
        />
      </div>
    </div>
  );
}
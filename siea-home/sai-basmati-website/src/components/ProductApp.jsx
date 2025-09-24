import React, { useState, useEffect } from 'react';
import { LanguageProvider, useLanguage } from '../contexts/LanguageContext';
import { products } from '../data/products';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/NavbarProd';
import ProductsGrid from '../pages/ProductsGrid';
import BuyModal from '../pages/BuyModal';
import ThankYouPopup from '../components/ThankYouPopup';
import GoldenRiceAnimation from './GoldenRiceAnimation';
import Logo from '../assets/logo.png'
import '../Prod.css';

// ProfilePanel component with enhanced styling
const ProfilePanel = ({ profile, setProfile, isOpen, onClose }) => {
  const { t } = useLanguage();
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({ ...profile });

  const handleEdit = () => {
    setEditData({ ...profile });
    setIsEditing(true);
  };

  const handleSave = () => {
    setProfile({ ...editData });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setEditData(prev => ({ ...prev, [id]: value }));
  };

  const handleLogout = () => {
    setProfile(null); // Clear profile data
    onClose(); // Close the panel
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-opacity-25 z-50" onClick={onClose}></div>
      <div className={`profile-panel ${isOpen ? 'open' : ''}`}>
        <button className="profile-panel-close-btn" onClick={onClose} title="Close">&times;</button>
        <div className="profile-panel-content">
          <div className="profile-panel-header">
            <img className="profile-avatar" id="profileAvatar" src={profile.avatar} alt="Avatar" />
            <div className="profile-name" id="profileName">
              {isEditing ? (
                <input type="text" id="name" className="edit-profile-input text-white text-center font-bold" value={editData.name} onChange={handleChange} />
              ) : profile.name}
            </div>
            <div className="profile-customer">{t('customer')}</div>
          </div>
          {!isEditing ? (
            <div className="profile-info" id="profileInfo">
              <div className="profile-info-item">
                <div className="profile-info-label">{t('email')}</div>
                <div className="profile-info-value" id="profileEmail">{profile.email}</div>
              </div>
              <div className="profile-info-item">
                <div className="profile-info-label">{t('phone')}</div>
                <div className="profile-info-value" id="profilePhone">{profile.phone}</div>
              </div>
              <div className="profile-info-item">
                <div className="profile-info-label">{t('address')}</div>
                <div className="profile-info-value" id="profileAddress">{profile.address}</div>
              </div>
              <button className="glass edit-btn" onClick={handleEdit}>{t('edit')}</button>
              <button
                className="glass logout-btn mt-2"
                onClick={handleLogout}
              >
                {t('logout')}
              </button>
            </div>
          ) : (
            <div className="profile-edit" id="profileEdit">
              <input type="text" id="name" className="edit-profile-input" placeholder="Name" value={editData.name} onChange={handleChange} />
              <input type="email" id="email" className="edit-profile-input" placeholder="Email" value={editData.email} onChange={handleChange} />
              <input type="text" id="phone" className="edit-profile-input" placeholder="Phone" value={editData.phone} onChange={handleChange} />
              <input type="text" id="address" className="edit-profile-input" placeholder="Address" value={editData.address} onChange={handleChange} />
              <div className="profile-edit-buttons">
                <button className="glass save-btn" onClick={handleSave}>{t('save')}</button>
                <button className="glass cancel-btn" onClick={handleCancel}>{t('cancel')}</button>
              </div>
              <button
                className="glass logout-btn mt-2"
                onClick={handleLogout}
              >
                {t('logout')}
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

const AppContent = () => {
  const { t } = useLanguage();
  const [filteredCategory, setFilteredCategory] = useState('Basmati Rice');
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [profile, setProfile] = useState({
    name: 'Sai Agro Customer',
    email: 'customer@siea.com',
    phone: '+91 9000000000',
    address: 'Hyderabad, Telangana, India',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
  });
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isBuyModalOpen, setIsBuyModalOpen] = useState(false);
  const [isThankYouOpen, setIsThankYouOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isNavbarOpen, setIsNavbarOpen] = useState(false);

  useEffect(() => {
    filterProducts();
  }, [filteredCategory, searchQuery]);

  const filterProducts = () => {
    let filtered = products;
    if (filteredCategory !== 'All') {
      filtered = filtered.filter((product) => product.category === filteredCategory);
    }
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (product) =>
          product.name.en.toLowerCase().includes(query) ||
          (product.desc.en && product.desc.en.toLowerCase().includes(query))
      );
    }
    setFilteredProducts(filtered);
  };

  const showProfilePanel = () => setIsProfileOpen(true);
  const hideProfilePanel = () => setIsProfileOpen(false);
  const showBuyQuery = (productId) => {
    const product = products.find((p) => p.id === productId);
    setSelectedProduct(product);
    setIsBuyModalOpen(true);
  };
  const hideBuyModal = () => {
    setIsBuyModalOpen(false);
    setSelectedProduct(null);
  };
  const handleBuySubmit = () => {
    setIsBuyModalOpen(false);
    setIsThankYouOpen(true);
  };
  const goHome = () => {
    setFilteredCategory('Basmati Rice');
    setSearchQuery('');
  };

  const toggleSidebar = () => {
    console.log('AppContent: Toggling sidebar, current isSidebarOpen:', isSidebarOpen);
    setIsSidebarOpen(!isSidebarOpen);
    setIsNavbarOpen(false);
  };

  const toggleNavbar = () => {
    console.log('AppContent: Toggling navbar, current isNavbarOpen:', isNavbarOpen);
    setIsNavbarOpen(!isNavbarOpen);
    setIsSidebarOpen(false);
  };

  return (
    <div key="app-content" className="relative min-h-screen">
      <div className="fixed-inset">
        <GoldenRiceAnimation />
      </div>
      <div className="logo-container">
        <img
          src={Logo}
          alt="Company Logo"
          className="logo-image"
        />
      </div>
      {/* Fixed Navbar */}
      <div className="fixed top-0 left-0 right-0 h-[60px] z-50 bg-[#111111]">
        <Navbar
          searchProducts={setSearchQuery}
          showProductsPage={() => setFilteredCategory('Basmati Rice')}
          showProfilePanel={showProfilePanel}
          goHome={goHome}
          isNavOpen={isNavbarOpen}
          toggleNav={toggleNavbar}
        />
      </div>

      {/* Navbar Menu Backdrop */}
      <div
        className={`navbar-menu-backdrop ${isNavbarOpen ? 'open' : ''}`}
        onClick={() => {
          console.log('AppContent: Clicking backdrop, closing navbar');
          setIsNavbarOpen(false);
        }}
      ></div>

      {/* Main Content: Sidebar and Products */}
      <div className="flex pt-[60px] pb-[64px]">
        {/* Fixed Sidebar */}
        <div
          className={`fixed top-[60px] bottom-[64px] transition-all duration-300 ${isSidebarOpen ? 'w-64' : 'w-0'
            } bg-[#111111] z-40 overflow-hidden`}
        >
          <Sidebar
            filteredCategory={filteredCategory}
            setFilteredCategory={setFilteredCategory}
            isOpen={isSidebarOpen}
            toggleSidebar={toggleSidebar}
          />
        </div>

        {/* Scrollable Products Grid */}
        <div
          className={`products-container flex-1 transition-all duration-300 p-4 ${isNavbarOpen ? 'navbar-open' : isSidebarOpen ? 'sidebar-open' : 'ml-0'
            }`}
        >
          <ProductsGrid products={filteredProducts} showBuyQuery={showBuyQuery} />
        </div>
      </div>

      {/* Modals */}
      <ProfilePanel
        profile={profile}
        setProfile={setProfile}
        isOpen={isProfileOpen}
        onClose={hideProfilePanel}
      />
      <BuyModal
        isOpen={isBuyModalOpen}
        onClose={hideBuyModal}
        product={selectedProduct}
        products={products}
        onSubmit={handleBuySubmit}
      />
      <ThankYouPopup isOpen={isThankYouOpen} onClose={() => setIsThankYouOpen(false)} />
    </div>
  );
};

const ProductApp = () => (
  <LanguageProvider>
    <AppContent />
  </LanguageProvider>
);

export default ProductApp;
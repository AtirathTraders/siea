import React, { useState, useEffect, useRef } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { riceData } from "../data/products";
import ThankYouPopup from "../components/ThankYouPopup";
import { submitQuote } from "../firebasequote"; // Firebase helper

const BuyModal = ({ isOpen, onClose, product }) => {
  const { t } = useLanguage();
  const [grade, setGrade] = useState("");
  const [packing, setPacking] = useState("");
  const [quantity, setQuantity] = useState("");
  const [port, setPort] = useState("");
  const [additionalInfo, setAdditionalInfo] = useState("");
  const [grades, setGrades] = useState([]);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [showThankYou, setShowThankYou] = useState(false);
  const canvasRef = useRef(null);

  const countryOptions = [
    { value: "+91", flag: "🇮🇳", name: "India", length: 10 },
    { value: "+1", flag: "🇺🇸", name: "USA", length: 10 },
    { value: "+44", flag: "🇬🇧", name: "UK", length: 10 },
    { value: "+971", flag: "🇦🇪", name: "UAE", length: 9 },
    { value: "+61", flag: "🇦🇺", name: "Australia", length: 9 },
    { value: "+98", flag: "🇮🇷", name: "Iran", length: 10 },
  ];

  // Load grades for selected product
  useEffect(() => {
    if (product) {
      const variety = product.name.en;
      const varietyEntries = riceData.filter((e) => e.variety === variety);
      const uniqueGrades = [...new Set(varietyEntries.map((e) => e.grade))];
      setGrades(uniqueGrades);
    }
  }, [product]);

  const validatePhoneNumber = (number, code) => {
    const selectedCountry = countryOptions.find((opt) => opt.value === code);
    const expectedLength = selectedCountry?.length || 10;
    if (!number) {
      setPhoneError("Phone number is required");
      return false;
    } else if (number.length !== expectedLength) {
      setPhoneError(`Phone number must be ${expectedLength} digits`);
      return false;
    } else if (!/^\d+$/.test(number)) {
      setPhoneError("Phone number must contain only digits");
      return false;
    } else {
      setPhoneError("");
      return true;
    }
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      setEmailError("Email is required");
      return false;
    } else if (!emailRegex.test(email)) {
      setEmailError("Please enter a valid email address");
      return false;
    } else {
      setEmailError("");
      return true;
    }
  };

  const handleCountryChange = (e) => {
    const newCode = e.target.value;
    setCountryCode(newCode);
    validatePhoneNumber(phoneNumber, newCode);
  };

  const handlePhoneChange = (e) => {
    const value = e.target.value.replace(/\D/g, "");
    setPhoneNumber(value);
    validatePhoneNumber(value, countryCode);
  };

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    validateEmail(value);
  };

  // ✅ Submit form to Firebase + WhatsApp
  const handleSubmit = async () => {
    if (!quantity || !packing || !port || !grade || !fullName) {
      alert("Please fill all required fields.");
      return;
    }
    const isPhoneValid = validatePhoneNumber(phoneNumber, countryCode);
    const isEmailValid = validateEmail(email);

    if (!isPhoneValid || !isEmailValid) {
      if (!isPhoneValid) alert("Please enter a valid phone number.");
      if (!isEmailValid) alert("Please enter a valid email address.");
      return;
    }

    const fullPhoneNumber = `${countryCode} ${phoneNumber}`;

    const message = `Hello! I want a quote for:
- Name: ${fullName}
- Email: ${email}
- Phone: ${fullPhoneNumber}
- Variety: ${product?.name?.en || ""}
- Grade: ${grade}
- Packing: ${packing}
- Quantity: ${quantity} MT
- Port: ${port}
${additionalInfo ? `- Additional Info: ${additionalInfo}` : ""}
Thank you!`;

    const quoteData = {
      name: fullName,
      email,
      phone: fullPhoneNumber,
      product: product?.name?.en || "",
      grade,
      packing,
      quantity,
      port,
      additionalInfo: additionalInfo || "",
      timestamp: Date.now(),
    };

    try {
      await submitQuote(quoteData); // Save to Firebase

      // Send message on WhatsApp
      window.open(
        `https://wa.me/+919703744571?text=${encodeURIComponent(message)}`,
        "_blank"
      );

      setShowThankYou(true);
    } catch (err) {
      console.error("Error submitting form:", err);
      alert("Something went wrong. Please try again.");
    }
  };

  const handleClose = () => {
    setGrade("");
    setPacking("");
    setQuantity("");
    setPort("");
    setAdditionalInfo("");
    setFullName("");
    setEmail("");
    setPhoneNumber("");
    setCountryCode("+971");
    setPhoneError("");
    setEmailError("");
    setShowThankYou(false);
    onClose();
  };

  const getCurrentCountry = () =>
    countryOptions.find((opt) => opt.value === countryCode);

  if (!isOpen) return null;

  return (
    <div className="buy-modal-overlay">
      <div className="buy-modal-container">
        <canvas ref={canvasRef} className="buy-modal-canvas" />
        <button
          className="buy-modal-close-btn"
          onClick={handleClose}
          aria-label="Close modal"
        >
          &times;
        </button>
        <div className="buy-modal-header">
          <h2 className="buy-modal-title">{t("get_quote")}</h2>
        </div>
        <div className="buy-modal-body">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit();
            }}
          >
            {/* Contact Information */}
            <section className="form-section">
              <h3>{t("Contact Information")}</h3>

              <label>
                {t("Full Name")} *
                <input
                  type="text"
                  placeholder={t("Enter Full Name")}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                  className="input-field"
                />
              </label>

              <label>
                {t("Email Address")} *
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={handleEmailChange}
                  required
                  className="input-field"
                />
                {emailError && <div className="error-text">{emailError}</div>}
              </label>

              <label>
                {t("Phone Number")} *
                <div className="phone-input-group">
                  <select
                    value={countryCode}
                    onChange={handleCountryChange}
                    className="country-code-select"
                  >
                    {countryOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.flag} {option.value}
                      </option>
                    ))}
                  </select>
                  <input
                    type="tel"
                    placeholder={`${t("Enter your phone number")} (${
                      getCurrentCountry()?.length || 10
                    } digits)`}
                    value={phoneNumber}
                    onChange={handlePhoneChange}
                    maxLength={getCurrentCountry()?.length || 10}
                    required
                    className="input-field flex-grow"
                  />
                </div>
                {phoneError && <div className="error-text">{phoneError}</div>}
              </label>
            </section>

            {/* Product Information */}
            <section className="form-section">
              <h3>{t("Product Information")}</h3>

              <label>
                {t("category")}
                <select
                  disabled
                  value={product?.category}
                  className="select-field"
                >
                  <option value={product?.category}>
                    {product?.category}
                  </option>
                </select>
              </label>

              <label>
                {t("Grade")}
                <select
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  required
                  className="select-field"
                >
                  <option value="">{t("select grade")}</option>
                  {grades.map((g, i) => (
                    <option key={i} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                {t("Packing")}
                <select
                  value={packing}
                  onChange={(e) => setPacking(e.target.value)}
                  required
                  className="select-field"
                >
                  <option value="">{t("select packing")}</option>
                  <option value="10 Kg Bag">10 Kg Bag</option>
                  <option value="25 Kg Bag">25 Kg Bag</option>
                  <option value="50 Kg Bag">50 Kg Bag</option>
                  <option value="100 Kg Bag">100 Kg Bag</option>
                  <option value="qtls">Per qtls</option>
                  <option value="Tones">Tones</option>
                  <option value="Bulk">Bulk</option>
                </select>
              </label>

              <label>
                {t("quantity mt")}
                <input
                  type="number"
                  placeholder="e.g. 100"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  required
                  className="input-field"
                />
              </label>

              <label>
                {t("Port")}
                <select
                  value={port}
                  onChange={(e) => setPort(e.target.value)}
                  required
                  className="select-field"
                >
                  <option value="">{t("select port")}</option>
                  <option value="Mundra">Mundra</option>
                  <option value="Kandla">Kandla</option>
                  <option value="Nhava Sheva">Nhava Sheva</option>
                  <option value="Chennai">Chennai</option>
                  <option value="Vizag">Vizag</option>
                  <option value="Kolkata">Kolkata</option>
                </select>
              </label>

              <label>
                {t("Additional Info")}
                <textarea
                  placeholder={t("additional info placeholder")}
                  value={additionalInfo}
                  onChange={(e) => setAdditionalInfo(e.target.value)}
                  className="textarea-field"
                />
              </label>
            </section>

            <button type="submit" className="submit-btn">
              {t("get quote")}
            </button>
          </form>
        </div>
      </div>

      <ThankYouPopup
        isOpen={showThankYou}
        onClose={() => {
          setShowThankYou(false);
          onClose();
        }}
      />
    </div>
  );
};
export default BuyModal;

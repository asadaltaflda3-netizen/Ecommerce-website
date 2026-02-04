import React, { useState } from 'react';
import './PayoutPage.css';

const PayoutPage = () => {
  const [formData, setFormData] = useState({
    fullName: 'Muhammad Asad',
    email: 'asadaltaf.lda@gmail.com',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    billingAddress: {
      street: '',
      city: '',
      state: '',
      zipCode: ''
    }
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateCardNumber = (cardNumber) => {
    const cardRegex = /^\d{16}$/;
    return cardRegex.test(cardNumber.replace(/\s/g, ''));
  };

  const validateExpiryDate = (expiryDate) => {
    const expiryRegex = /^(0[1-9]|1[0-2])\/\d{2}$/;
    if (!expiryRegex.test(expiryDate)) return false;
    
    const [month, year] = expiryDate.split('/');
    const currentYear = new Date().getFullYear() % 100;
    const currentMonth = new Date().getMonth() + 1;
    
    const expYear = parseInt(year);
    const expMonth = parseInt(month);
    
    if (expYear < currentYear) return false;
    if (expYear === currentYear && expMonth < currentMonth) return false;
    
    return true;
  };

  const validateCVV = (cvv) => {
    const cvvRegex = /^\d{3}$/;
    return cvvRegex.test(cvv);
  };

  const validateZipCode = (zipCode) => {
    const zipRegex = /^\d{5}(-\d{4})?$/;
    return zipRegex.test(zipCode);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.cardNumber.trim()) {
      newErrors.cardNumber = 'Card Number is required';
    } else if (!validateCardNumber(formData.cardNumber)) {
      newErrors.cardNumber = 'Card Number must be 16 digits';
    }

    if (!formData.expiryDate.trim()) {
      newErrors.expiryDate = 'Expiry Date is required';
    } else if (!validateExpiryDate(formData.expiryDate)) {
      newErrors.expiryDate = 'Please enter a valid expiry date (MM/YY)';
    }

    if (!formData.cvv.trim()) {
      newErrors.cvv = 'CVV is required';
    } else if (!validateCVV(formData.cvv)) {
      newErrors.cvv = 'CVV must be 3 digits';
    }

    if (!formData.billingAddress.street.trim()) {
      newErrors.street = 'Street Address is required';
    }

    if (!formData.billingAddress.city.trim()) {
      newErrors.city = 'City is required';
    }

    if (!formData.billingAddress.state.trim()) {
      newErrors.state = 'State is required';
    }

    if (!formData.billingAddress.zipCode.trim()) {
      newErrors.zipCode = 'ZIP Code is required';
    } else if (!validateZipCode(formData.billingAddress.zipCode)) {
      newErrors.zipCode = 'Please enter a valid ZIP Code';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    if (name.startsWith('billing')) {
      const field = name.split('.')[1];
      setFormData(prev => ({
        ...prev,
        billingAddress: {
          ...prev.billingAddress,
          [field]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }

    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const formatExpiryDate = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    return v;
  };

  const handleCardNumberChange = (e) => {
    const formatted = formatCardNumber(e.target.value);
    setFormData(prev => ({
      ...prev,
      cardNumber: formatted
    }));
    if (errors.cardNumber) {
      setErrors(prev => ({
        ...prev,
        cardNumber: ''
      }));
    }
  };

  const handleExpiryDateChange = (e) => {
    const formatted = formatExpiryDate(e.target.value);
    setFormData(prev => ({
      ...prev,
      expiryDate: formatted
    }));
    if (errors.expiryDate) {
      setErrors(prev => ({
        ...prev,
        expiryDate: ''
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      setIsSubmitted(true);
      // Reset form after 3 seconds
      setTimeout(() => {
        setFormData({
          fullName: '',
          email: '',
          cardNumber: '',
          expiryDate: '',
          cvv: '',
          billingAddress: {
            street: '',
            city: '',
            state: '',
            zipCode: ''
          }
        });
        setIsSubmitted(false);
      }, 3000);
    }
  };

  if (isSubmitted) {
    return (
      <div className="payout-container">
        <div className="success-message">
          <div className="success-icon">✓</div>
          <h2>Payment Successful!</h2>
          <p>Thank you for your purchase, {formData.fullName}!</p>
          <p>Your payment has been processed securely.</p>
          <p>Order confirmation has been sent to your email.</p>
          <div className="order-summary">
            <h3>Order Summary</h3>
            <div className="summary-item">
              <span>Transaction ID:</span>
              <span>TXN{Date.now()}</span>
            </div>
            <div className="summary-item">
              <span>Payment Method:</span>
              <span>•••• •••• •••• {formData.cardNumber.slice(-4)}</span>
            </div>
            <div className="summary-item">
              <span>Status:</span>
              <span className="status-completed">Completed</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="payout-container">
      <div className="payout-form">
        <div className="form-header">
          <div className="brand-logo">
            <div className="logo-icon">🛒</div>
            <span className="brand-name">PremiumStore</span>
          </div>
          <div className="security-badge">
            <span className="security-icon">🔒</span>
            <span>Secure Checkout</span>
          </div>
        </div>
        
        <div className="welcome-section">
          <h1>Complete Your Purchase</h1>
          <p>Welcome, <strong>{formData.fullName}</strong>! Please enter your payment details to complete your order.</p>
        </div>
        
        <div className="form-content">
        <form onSubmit={handleSubmit}>
          <div className="form-section">
            <h2>Personal Information</h2>
            <div className="form-group">
              <label htmlFor="fullName">Full Name</label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                className={errors.fullName ? 'error' : ''}
                placeholder="John Doe"
              />
              {errors.fullName && <span className="error-message">{errors.fullName}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className={errors.email ? 'error' : ''}
                placeholder="john@example.com"
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>
          </div>

          <div className="form-section">
            <h2>Payment Method</h2>
            <div className="accepted-cards">
              <span className="cards-label">We accept:</span>
              <div className="card-icons">
                <div className="card-icon visa">VISA</div>
                <div className="card-icon mastercard">MC</div>
                <div className="card-icon amex">AMEX</div>
                <div className="card-icon discover">DISC</div>
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="cardNumber">Card Number</label>
              <input
                type="text"
                id="cardNumber"
                name="cardNumber"
                value={formData.cardNumber}
                onChange={handleCardNumberChange}
                className={errors.cardNumber ? 'error' : ''}
                placeholder="1234 5678 9012 3456"
                maxLength="19"
              />
              {errors.cardNumber && <span className="error-message">{errors.cardNumber}</span>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="expiryDate">Expiry Date</label>
                <input
                  type="text"
                  id="expiryDate"
                  name="expiryDate"
                  value={formData.expiryDate}
                  onChange={handleExpiryDateChange}
                  className={errors.expiryDate ? 'error' : ''}
                  placeholder="MM/YY"
                  maxLength="5"
                />
                {errors.expiryDate && <span className="error-message">{errors.expiryDate}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="cvv">CVV</label>
                <input
                  type="text"
                  id="cvv"
                  name="cvv"
                  value={formData.cvv}
                  onChange={handleInputChange}
                  className={errors.cvv ? 'error' : ''}
                  placeholder="123"
                  maxLength="3"
                />
                {errors.cvv && <span className="error-message">{errors.cvv}</span>}
              </div>
            </div>
          </div>

          <div className="form-section">
            <h2>Billing Address</h2>
            <div className="form-group">
              <label htmlFor="street">Street Address</label>
              <input
                type="text"
                id="street"
                name="billing.street"
                value={formData.billingAddress.street}
                onChange={handleInputChange}
                className={errors.street ? 'error' : ''}
                placeholder="123 Main St"
              />
              {errors.street && <span className="error-message">{errors.street}</span>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="city">City</label>
                <input
                  type="text"
                  id="city"
                  name="billing.city"
                  value={formData.billingAddress.city}
                  onChange={handleInputChange}
                  className={errors.city ? 'error' : ''}
                  placeholder="New York"
                />
                {errors.city && <span className="error-message">{errors.city}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="state">State</label>
                <input
                  type="text"
                  id="state"
                  name="billing.state"
                  value={formData.billingAddress.state}
                  onChange={handleInputChange}
                  className={errors.state ? 'error' : ''}
                  placeholder="NY"
                />
                {errors.state && <span className="error-message">{errors.state}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="zipCode">ZIP Code</label>
                <input
                  type="text"
                  id="zipCode"
                  name="billing.zipCode"
                  value={formData.billingAddress.zipCode}
                  onChange={handleInputChange}
                  className={errors.zipCode ? 'error' : ''}
                  placeholder="10001"
                />
                {errors.zipCode && <span className="error-message">{errors.zipCode}</span>}
              </div>
            </div>
          </div>

          <button type="submit" className="submit-btn">
          <span className="btn-icon">🔒</span>
          Complete Secure Payment
        </button>
        </form>

        <div className="form-footer">
          <div className="trust-badges">
            <div className="trust-item">
              <span className="trust-icon">🛡️</span>
              <span>SSL Encrypted</span>
            </div>
            <div className="trust-item">
              <span className="trust-icon">🔐</span>
              <span>PCI Compliant</span>
            </div>
            <div className="trust-item">
              <span className="trust-icon">🤝</span>
              <span>100% Secure</span>
            </div>
          </div>
          <div className="support-info">
            <p>Need help? Contact our 24/7 support</p>
            <p className="support-email">support@premiumstore.com</p>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
};

export default PayoutPage;

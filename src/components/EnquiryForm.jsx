import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { MOTORCYCLES } from '../data/dealershipData';

const ENQUIRY_TYPES = [
  'Book a Test Ride',
  'On-Road Price Quote',
  'Finance & EMI Options',
  'Two-Wheeler Exchange',
  'Service & Spares',
];

export function EnquiryForm({
  selectedMotorcycle = '',
  defaultEnquiryType = 'Book a Test Ride',
  idPrefix = 'contact',
  onSubmitted,
}) {
  const [formState, setFormState] = useState({
    fullName: '',
    phone: '',
    email: '',
    motorcycle: selectedMotorcycle || MOTORCYCLES[0].name,
    enquiryType: defaultEnquiryType,
    preferredDate: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setFormState((prev) => ({
      ...prev,
      motorcycle: selectedMotorcycle || prev.motorcycle || MOTORCYCLES[0].name,
      enquiryType: defaultEnquiryType || prev.enquiryType,
    }));
  }, [selectedMotorcycle, defaultEnquiryType]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (onSubmitted) {
      onSubmitted(formState);
    }
  };

  const resetForm = () => {
    setSubmitted(false);
    setFormState({
      fullName: '',
      phone: '',
      email: '',
      motorcycle: selectedMotorcycle || MOTORCYCLES[0].name,
      enquiryType: defaultEnquiryType,
      preferredDate: '',
      message: '',
    });
  };

  if (submitted) {
    return (
      <div className="form-success-box" role="status">
        <h4>Enquiry Received — Thank You, {formState.fullName}</h4>
        <p>
          Our Singla Hero Premia advisor has received your{' '}
          <strong>{formState.enquiryType}</strong> request for the{' '}
          <strong>{formState.motorcycle}</strong> and will reach out shortly on{' '}
          <strong>{formState.phone}</strong>.
        </p>
        <button type="button" className="btn-outline" onClick={resetForm}>
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form className="enquiry-form-grid" onSubmit={handleSubmit}>
      <div className="form-field">
        <label htmlFor={`${idPrefix}-fullName`}>Full Name *</label>
        <input
          id={`${idPrefix}-fullName`}
          name="fullName"
          type="text"
          required
          placeholder="Enter your full name"
          value={formState.fullName}
          onChange={handleChange}
        />
      </div>

      <div className="form-field">
        <label htmlFor={`${idPrefix}-phone`}>Mobile Number *</label>
        <input
          id={`${idPrefix}-phone`}
          name="phone"
          type="tel"
          required
          pattern="[0-9+\-\s]{10,15}"
          placeholder="+91 98XXX XXXXX"
          value={formState.phone}
          onChange={handleChange}
        />
      </div>

      <div className="form-field">
        <label htmlFor={`${idPrefix}-email`}>Email Address</label>
        <input
          id={`${idPrefix}-email`}
          name="email"
          type="email"
          placeholder="you@example.com"
          value={formState.email}
          onChange={handleChange}
        />
      </div>

      <div className="form-field">
        <label htmlFor={`${idPrefix}-motorcycle`}>Select Motorcycle *</label>
        <select
          id={`${idPrefix}-motorcycle`}
          name="motorcycle"
          required
          value={formState.motorcycle}
          onChange={handleChange}
        >
          {MOTORCYCLES.map((bike) => (
            <option key={bike.id} value={bike.name}>
              {bike.name} ({bike.displacement})
            </option>
          ))}
        </select>
      </div>

      <div className="form-field">
        <label htmlFor={`${idPrefix}-enquiryType`}>Enquiry Type *</label>
        <select
          id={`${idPrefix}-enquiryType`}
          name="enquiryType"
          required
          value={formState.enquiryType}
          onChange={handleChange}
        >
          {ENQUIRY_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div className="form-field">
        <label htmlFor={`${idPrefix}-preferredDate`}>Preferred Date (Optional)</label>
        <input
          id={`${idPrefix}-preferredDate`}
          name="preferredDate"
          type="date"
          value={formState.preferredDate}
          onChange={handleChange}
        />
      </div>

      <div className="form-field form-field--full">
        <label htmlFor={`${idPrefix}-message`}>Message / Requirements</label>
        <textarea
          id={`${idPrefix}-message`}
          name="message"
          rows={2}
          placeholder="Share any questions regarding variants, down payment, exchange, or test ride timing..."
          value={formState.message}
          onChange={handleChange}
        />
      </div>

      <div className="form-field form-field--full">
        <button type="submit" className="btn-primary btn-submit">
          <span>Submit Enquiry</span>
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}

import React, { useState } from 'react';
import './StudentVerification.css';

const VerificationPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    regNo: '',
    rewardsVerified: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.regNo || !formData.rewardsVerified) {
      alert('Please fill in all fields');
      return;
    }

    if (!['yes', 'no', 'Yes', 'No', 'YES', 'NO'].includes(formData.rewardsVerified)) {
      alert('Please enter either "Yes" or "No" for rewards verification');
      return;
    }

    setIsLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      console.log('Form Submitted:', formData);
      setIsSubmitted(true);
      
      // Reset form after submission
      setFormData({
        name: '',
        regNo: '',
        rewardsVerified: ''
      });
      
    } catch (error) {
      console.error('Submission error:', error);
      alert('Failed to submit. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="main-content3">
      <h2 className="page-title">Rewards Verification</h2>
      
      <div className="verification-container">
        {isSubmitted ? (
          <div className="success-message">
            <h3>Verification Submitted Successfully!</h3>
            <p>Your rewards verification request has been received. We'll get back to you soon.</p>
            <button 
              className="submit-btn"
              onClick={() => setIsSubmitted(false)}
            >
              Submit Another Request
            </button>
          </div>
        ) : (
          <form className="verification-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="form-input"
                placeholder="Enter your full name"
                disabled={isLoading}
                required
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Registration Number</label>
              <input
                type="text"
                name="regNo"
                value={formData.regNo}
                onChange={handleChange}
                className="form-input"
                placeholder="Enter your registration number"
                disabled={isLoading}
                required
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Are your rewards points verified? (Yes/No)</label>
              <select
                name="rewardsVerified"
                value={formData.rewardsVerified}
                onChange={handleChange}
                className="form-select"
                disabled={isLoading}
                required
              >
                <option value="">Select an option</option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </div>
            
            <button 
              type="submit" 
              className="submit-btn"
              disabled={isLoading}
            >
              {isLoading ? 'Submitting...' : 'Submit Verification'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default VerificationPage;

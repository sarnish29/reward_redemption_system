import React, { useState } from 'react';
import './StudentQueries.css';

const StudentQueries = () => {
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    regNo: '',
    query: '',
  });

  // Handle form input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Query Submitted:', formData);

    // Clear the form fields after submission
    setFormData({
      name: '',
      regNo: '',
      query: '',
    });
  };

  return (
    <div className="main-content4">
      <h2 className="page-title">Submit a Query</h2>
      
      <div className="query-form-container">
        <form className="query-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="form-input"
              placeholder="Enter your full name"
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
              required
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Your Query</label>
            <textarea
              name="query"
              value={formData.query}
              onChange={handleChange}
              className="form-textarea"
              placeholder="Please describe your query in detail..."
              rows="5"
              required
            ></textarea>
          </div>
          
          <button type="submit" className="submit-btn">
            Submit Query
          </button>
        </form>
      </div>
    </div>
  );
};

export default StudentQueries;

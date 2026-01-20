import React, { useState } from 'react';
import './AdminHome.css';

const Home1 = () => {
  const [date, setDate] = useState('');
  const [year, setYear] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setDate('');
    setYear('');
    alert('Responses have been cleared!');
  };

  return (
    <div className="main-content7">
      <h2 className="page-title">Redemption Details</h2>
      <form className="form-container6" onSubmit={handleSubmit}>
        <div className="form-row">
          <label className="form-label">
            <center>REDEMPTION DATE</center>
          </label>
          <input
            type="date"
            className="form-input"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <div className="form-row">
          <label className="form-label">
            <center>YEAR</center>
          </label>
          <select
            className="form-input"
            value={year}
            onChange={(e) => setYear(e.target.value)}
          >
            <option value="" disabled>
              Select Year
            </option>
            <option value="1st">1st</option>
            <option value="2nd">2nd</option>
            <option value="3rd">3rd</option>
            <option value="4th">4th</option>
          </select>
        </div>

        <div className="submit-button-container">
          <button type="submit" className="submit-button">
            SUBMIT
          </button>
        </div>
      </form>
    </div>
  );
};

export default Home1;

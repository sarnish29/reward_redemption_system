import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHome, faExchangeAlt, faPercentage, faArrowRight, faQuestionCircle } from '@fortawesome/free-solid-svg-icons';
import './AdminSideBar.css'; // Include CSS for styling

const AdminSideBar = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const toggleDropdown = () => {
    setShowDropdown(!showDropdown); // Toggle the dropdown visibility
  };

  return (
    <div className="admin-sidebar">
      <br></br>
      <br></br>
      <br></br>
      <ul className="sidebar-menu">
        <li>
          <Link to="/home1">
            <FontAwesomeIcon icon={faHome} style={{marginRight: '8px'}} /> Home
          </Link>
        </li>
        <li>
          {/* Handle click to toggle dropdown */}
          <div onClick={toggleDropdown} className="dropdown-link">
            <FontAwesomeIcon icon={faExchangeAlt} style={{marginRight: '8px'}} /> Redemption Process
          </div>
          {/* Conditionally render dropdown */}
          {showDropdown && (
            <ul className="dropdown-menu">
              <li>
                <Link to="/ratio-page"><FontAwesomeIcon icon={faPercentage} style={{marginRight: '8px'}} /> Ratio</Link>
              </li>
              <li>
                <Link to="/proceed-page"><FontAwesomeIcon icon={faArrowRight} style={{marginRight: '8px'}} /> Proceed</Link>
              </li>
            </ul>
          )}
        </li>
        <li>
          <Link to="/queries-page1">
            <FontAwesomeIcon icon={faQuestionCircle} style={{marginRight: '8px'}} /> Queries
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default AdminSideBar;
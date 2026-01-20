import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHome, faChartLine, faCheckCircle, faQuestionCircle } from '@fortawesome/free-solid-svg-icons';
import './StudentSideBar.css';

const StudentSideBar = () => {
  return (
    <div className="student-sidebar">
      <br />
      <br />
      <br />
      <ul className="sidebar-menu">
        <li>
          <Link to="/home">
            <FontAwesomeIcon icon={faHome} className="sidebar-icon" /> Home
          </Link>
        </li>
        <li>
          <Link to="/redemption-details">
            <FontAwesomeIcon icon={faChartLine} className="sidebar-icon" /> Redemption Details
          </Link>
        </li>
        <li>
          <Link to="/verified-page">
            <FontAwesomeIcon icon={faCheckCircle} className="sidebar-icon" /> Verified Page
          </Link>
        </li>
        <li>
          <Link to="/queries-page">
            <FontAwesomeIcon icon={faQuestionCircle} className="sidebar-icon" /> Queries Page
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default StudentSideBar;

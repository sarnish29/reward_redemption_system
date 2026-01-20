import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBell, faUserCircle } from '@fortawesome/free-solid-svg-icons';
import './StudentNavBar.css';

const StudentNavBar = ({ setAuth }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    console.log('Logging out...');
    setAuth({ isAuthenticated: false, role: '' });
    navigate('/');
  };

  return (
    <nav className="navbar1">
      {/* LOGO */}
      <div className="navbar-logo">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSH3eKBrpJqokqflN1N3ooSWWLBb7H9zXgkr2-qSf0wWfOPHYQ64iMeS4pDY-z6CpQJeA&usqp=CAU"
          alt="Bannari Amman Institute of Technology"
          className="logo"
        />
      </div>

      {/* RIGHT SECTION */}
      <div className="navbar-right">
        <FontAwesomeIcon icon={faBell} className="icon" title="Notifications" />
        <FontAwesomeIcon
          icon={faUserCircle}
          className="icon user-icon"
          title="Profile"
        />
        <button
          className="logout-button"
          onClick={handleLogout}
          title="Logout"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default StudentNavBar;

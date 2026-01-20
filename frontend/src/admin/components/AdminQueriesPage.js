import React from 'react';
import { useNavigate } from "react-router-dom"; // For routing
import './AdminQueriesPage.css'; // Importing the correct CSS file

const AdminRatio = () => {
  const navigate = useNavigate(); // Initialize navigate

  // Define initial table data with blank cells for Name, Roll No, Year
  const data = [
    { id: 1, name: '', rollNo: '', year: '' },
    { id: 2, name: '', rollNo: '', year: '' },
    { id: 3, name: '', rollNo: '', year: '' },
    { id: 4, name: '', rollNo: '', year: '' },
    { id: 5, name: '', rollNo: '', year: '' },
    { id: 6, name: '', rollNo: '', year: '' },
    { id: 7, name: '', rollNo: '', year: '' },
    { id: 8, name: '', rollNo: '', year: '' },
    { id: 9, name: '', rollNo: '', year: '' },
    { id: 10, name: '', rollNo: '', year: '' },
  ];

  // Handle "View" button click to navigate to a new page
  const handleViewClick = () => {
    navigate('/reason'); // Change this to the path of your new page
  };

  return (
    <div className="table-container5">
      <div className="table-wrapper">
        <table className="custom-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Roll No</th>
              <th>Year</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row) => (
              <tr key={row.id}>
                <td>{row.name || ''}</td>
                <td>{row.rollNo || ''}</td>
                <td>{row.year || ''}</td>
                <td>
                  <button className="view-btn" onClick={handleViewClick}>
                    View Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminRatio;

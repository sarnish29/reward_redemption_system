import React, { useState } from 'react';
import './AdminRatio.css';

const AdminRatio = () => {
  const [data, setData] = useState([
    { id: 1, department: 'CSE', ratio: '1.2', isEditing: false },
    { id: 2, department: 'CT', ratio: '0.8', isEditing: false },
    { id: 3, department: 'IT', ratio: '1.5', isEditing: false },
    { id: 4, department: 'AIDS', ratio: '1.2', isEditing: false },
    { id: 5, department: 'AIML', ratio: '0.8', isEditing: false },
    { id: 6, department: 'BM', ratio: '1.5', isEditing: false },
    { id: 7, department: 'ISE', ratio: '1.2', isEditing: false },
    { id: 8, department: 'CSBS', ratio: '0.8', isEditing: false },
    { id: 9, department: 'TX', ratio: '1.5', isEditing: false },
    { id: 10, department: 'CE', ratio: '1.2', isEditing: false },
  ]);

  const handleEdit = (id) => {
    setData(data.map(row =>
      row.id === id ? { ...row, isEditing: !row.isEditing } : row
    ));
  };

  const handleInputChange = (e, id) => {
    const value = e.target.value;

    // Allow formats like 17:1 or 1.5
    if (/^\d*[:.]?\d*$/.test(value) || value === '') {
      setData(data.map(row =>
        row.id === id ? { ...row, ratio: value } : row
      ));
    }
  };

  // Display ratio using ":" instead of "."
  const formatDisplayRatio = (ratio) => {
    return ratio ? ratio.toString().replace('.', ':') : '';
  };

  return (
    <div className="table-container5">
      <div className="table-wrapper">
        <table className="custom-table">
          <thead>
            <tr>
              <th>Department</th>
              <th>Ratio</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {data.map((row) => (
              <tr key={row.id}>
                <td>{row.department}</td>

                <td>
                  {row.isEditing ? (
                    <input
                      type="text"
                      className="ratio-input"
                      value={row.ratio}
                      onChange={(e) => handleInputChange(e, row.id)}
                      placeholder="17:1"
                      style={{ width: '80px' }}
                    />
                  ) : (
                    formatDisplayRatio(row.ratio)
                  )}
                </td>

                <td>
                  <button
                    className={row.isEditing ? 'save-btn' : 'view-btn'}
                    onClick={() => handleEdit(row.id)}
                  >
                    {row.isEditing ? 'Save' : 'Edit'}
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

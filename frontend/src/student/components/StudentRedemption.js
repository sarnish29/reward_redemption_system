import React from "react";
import "./StudentRedemption.css";

const RedemptionDetails = () => {
  const subjects = ["22CT701", "22CT702", "22CT703", "22CT704", "22CT705"];
  const marks = [15, 15, 20, 15, 20];
  const totalMarks = marks.reduce((a, b) => a + b, 0);

  return (
    <div className="redemption-page">
      <div className="redemption-wrapper">

        {/* HEADER TEXT (PLAIN) */}
        <div className="points-header-text">
          Rewards Points Taken for Redemption :
          <span className="points-value">15000</span>
        </div>

        {/* TABLE CARD */}
        <div className="marks-card">
          <div
            className="table-row table-header"
            style={{ gridTemplateColumns: `repeat(${subjects.length}, 1fr)` }}
          >
            {subjects.map((sub, i) => (
              <div key={i} className="header-cell">
                {sub}
              </div>
            ))}
          </div>

          <div
            className="table-row table-body"
            style={{ gridTemplateColumns: `repeat(${marks.length}, 1fr)` }}
          >
            {marks.map((mark, i) => (
              <div key={i} className="body-cell">
                {mark}
              </div>
            ))}
          </div>
        </div>

        {/* TOTAL TEXT (PLAIN) */}
        <div className="total-marks-text">
          Total Marks: <span>{totalMarks}</span>
        </div>

      </div>
    </div>
  );
};

export default RedemptionDetails;

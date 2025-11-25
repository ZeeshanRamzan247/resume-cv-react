import React from 'react'
import "./Education.css"

const Education = () => {
  return (
    <div>
      <section className="education-section" >
      <div className="education-container">
        <h3 className="education-title">Educations</h3>
        <div className="education-list">
          <div className="education-item">
            <span className="edu-institute">Punjab Group of Colleges (PGC)</span>
            <span className="edu-detail">F.Sc, Pre-Engineering</span>
          </div>

          <div className="education-item">
            <span className="edu-institute">University of Management and Technology (UMT)</span>
            <span className="edu-detail">BS in Computer Science</span>
          </div>
        </div>
      </div>
    </section>
    </div>
  )
}

export default Education

import React from 'react'
import "./Experience.css"

const Experience = () => {
  return (
    <div>
      <section className="experience-section" >
      <div className="experience-container">
        <h3 className="experience-title">Experiences</h3>
        <div className="experience-list">
          <div className="experience-item">
            <span className="exp-role">Figma Designer</span>
            <span className="exp-duration">Jan 2022 - Dec 2022</span>
            <p className="exp-description">
              Designed user interfaces and interactive prototypes, collaborated with developers to implement visually appealing web layouts.
            </p>
          </div>

          <div className="experience-item">
            <span className="exp-role">Web Developer</span>
            <span className="exp-duration">Feb 2023 - Present</span>
            <p className="exp-description">
              Developed responsive websites using HTML, CSS, JavaScript, Bootstrap, and React. Optimized performance and enhanced user experience.
            </p>
          </div>
        </div>
      </div>
    </section>
    </div>
  )
}

export default Experience

import React from 'react'
import "./Skill.css";
const Skill = () => {
  return (
    <section className="skills-section">
      <div className="skills-container">
        <h3 className="skills-title">Technical Skills</h3>
        <table className="skills-table">
          <tbody>
            <tr>
              <td>HTML</td>
              <td>Bootstrap</td>
              <td>Figma</td>
            </tr>
            <tr>
              <td>CSS</td>
              <td>JavaScript</td>
              <td>React</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default Skill

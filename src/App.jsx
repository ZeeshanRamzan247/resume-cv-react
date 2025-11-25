import './App.css'
import Education from './Components/Education/Education'
import Experience from './Components/Experience/Experience'
import Navbar from './Components/Navbar/Navbar'
import Profile from './Components/Profile/Profile'
import Skill from './Components/Skill/Skill'

function App() {
  return (
    <>
       <div id="cv-root">
      <Navbar />
      <Profile />
      <Skill />
      <Education />
      <Experience />
    </div>
    </>
  )
}

export default App


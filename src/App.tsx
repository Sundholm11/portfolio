import Home from '@components/Home'
import Navbar from '@components/Navbar'
import Projects from '@components/Projects'
import AboutMe from '@components/AboutMe'
import Experience from '@components/Experience'

import '@styles/App.scss'

const App: React.FC = () => {
  return (
    <div className="App" >
      <Navbar />
      <Home />
      <AboutMe />
      <Projects />
      <Experience />
    </div>
  )
}

export default App

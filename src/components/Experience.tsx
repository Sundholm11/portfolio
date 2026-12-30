import '@styles/Experience.scss'

const Experience: React.FC = () => {
  return (
    <div id="experience" className="mainContainer">
      <div className="expContainer childContainer">
        <h2>Education</h2>
        <ul className="expUl">
          <li>
            <p>University of Turku</p>
            <p>Master of Science</p>
            <p>Software Engineering</p>
            <p>2023 - 2026</p>
          </li>
          <li>
            <p>University of Turku</p>
            <p>Bachelor of Science</p>
            <p>Computer Science</p>
            <p>2018 - 2023</p>
          </li>
          <li>
            <p>Forssa Upper Secondary</p>
          </li>
        </ul>
      </div>
      <div className="expContainer childContainer">
        <h2>Experience</h2>
        <ul className="expUl">
          <li>
            <p>Ambientia oy</p>
            <p>Junior Software Developer</p>
            <p>Summer 2021 - present</p>
          </li>
          <li>
            <p>Lounea oy</p>
            <p>IT Support</p>
            <p>Summer 2019</p>
          </li>
          <li>
            <p>Autokeidas Forssa</p>
            <p>Cashier</p>
            <p>Summer 2018</p>
          </li>
          <li>
            <p>SuperDrecksKëscht Luxembourg</p>
            <p>Trainee</p>
            <p>Spring 2017</p>
          </li>
        </ul>
      </div>
    </div>
  )
}

export default Experience

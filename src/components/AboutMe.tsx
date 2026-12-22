import profilePic from '@images/pp.jpg'
import '@styles/AboutMe.scss'

const AboutMe: React.FC = () => {
  const age = new Date(new Date().getTime() - new Date(1998, 7, 11).getTime()).getFullYear() - 1970
  const yearsSinceGraduation = new Date(Date.now() - new Date(2017, 5).getTime()).getFullYear() - 1970

	return (
		<div id="aboutme" className="mainContainer">
			<div className="aboutLeftContainer">
        <img src={profilePic} alt="Daniel's face profile"/>
      </div>
      <div className="aboutRightContainer">
        <h2>About me</h2>
        <p>
          I code for work. Love sports, gym and running for free time.
        </p>
      </div>
		</div>
	)
}

export default AboutMe
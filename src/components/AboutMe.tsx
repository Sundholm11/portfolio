import profilePic from '@images/pp.jpg'
import '@styles/AboutMe.scss'

const AboutMe: React.FC = () => {

	return (
		<div id="aboutme" className="mainContainer">
			<div className="aboutLeftContainer">
        <img src={profilePic} alt="Daniel's face profile"/>
      </div>
      <div className="aboutRightContainer">
        <h2>About me</h2>
        <p>
          Code for work. Love sports, gym and running for free time.
        </p>
      </div>
		</div>
	)
}

export default AboutMe
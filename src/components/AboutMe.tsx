import profilePic from '@images/profilePicture.jpg'
import '@styles/AboutMe.scss'

const AboutMe: React.FC = () => {
  return (
    <div id="aboutme" className="mainContainer">
      <div className="aboutLeftContainer childContainer">
        <img src={profilePic} alt="Daniel's face profile"/>
      </div>
      <div className="aboutRightContainer childContainer">
        <h2>About me</h2>
        <p>
          I code for work. Love all kinds of sports. Training at gym and running during free time.
        </p>
        <hr/>
        <p>
          Contact: daniel.sundholm[at]hotmail.fi
        </p>
      </div>
    </div>
  )
}

export default AboutMe

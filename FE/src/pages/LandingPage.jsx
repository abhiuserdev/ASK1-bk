import { Link } from 'react-router-dom'

function LandingPage() {
  return (
    <div className="landing-container">
      <div className="floating-orbs">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
      </div>

      <div className="landing-content">
        <div className="logo">Q-Bank</div>
        <p className="tagline">Your personal question & answer vault</p>
        <Link to="/bank" className="ask-btn">Get Started &rarr;</Link>
      </div>
    </div>
  )
}

export default LandingPage

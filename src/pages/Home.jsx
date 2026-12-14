import { useNavigate } from "react-router"
import Button from "../components/Button/Button"
import './Home.css'

function Home() {
  const navigate = useNavigate()
  
  function handleStart() {
    navigate('/profile')
  }

  return (
    <section className="home-page">

      <div className="home-text">
        
        <p className="home-subtitle">A beautiful journey begins here ♡</p> 

        <h2>Welcome to Little Moments!</h2>

        <p className="home-description">
          Every smile, every milestone, and every little moment
          deserves to be remembered.
        </p>

        <p className="home-description">
          Create a special place to save your baby's precious
          memories throughout their first year.
        </p>

        <Button
          className="start-button"
          onClick={handleStart}
        >
          Start Your Journey
        </Button>
      </div>


    </section>
  )
}

export default Home
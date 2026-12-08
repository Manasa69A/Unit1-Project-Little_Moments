import { useState } from 'react'
import BabyProfile from './pages/BabyProfile'
import "./App.css";
function App() {
  const [babyProfile, setBabyProfile] = useState(null);

  function handleSaveProfile(newProfile) {
    setBabyProfile(newProfile);
  }

 return (
    <div className="app">
      <header>
        <h1>Little Moments</h1>
        <p>Capture your baby's precious first-year memories.</p>
      </header>

      <main>
        {babyProfile ? (
          <BabyProfile profile={babyProfile} />
        ) : (
          <BabyProfileForm onSave={handleSaveProfile} />
        )}
      </main>
    </div>
  )
}

export default App


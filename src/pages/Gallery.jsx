import { useNavigate } from "react-router"

// Imports the component that displays all memory cards
import MemoryList from "../components/MemoryList/MemoryList"
import Button from "../components/Button/Button"
import './Gallery.css'

// Receives baby profile and memories from App.jsx
function Gallery({ babyProfile, memories, onMemoryDelete }) {

  const navigate = useNavigate()

  return (
    <section className="gallery-page">

      {/* Baby welcome section */}
      {babyProfile ? (
        <div className="welcome-card">

          <div className="welcome-profile">

            {/* Displays baby's uploaded photo */}
            {babyProfile.photoPreview ? (
              <img
                src={babyProfile.photoPreview}
                alt="Baby profile"
                className="gallery-profile-photo"
              />
            ) : (
              <div className="gallery-photo-placeholder">
                ♡
              </div>
            )}

            <div>
              <p className="welcome-subtitle">
                Welcome to your memory space!
              </p>

              <h2>
                Hello, {babyProfile.babyName}! ♡
              </h2>

              <p>
                Let's save all your precious little moments.
              </p>
            </div>

          </div>

          {/* Reusable button navigates to Add Memory page */}
          <Button
            className="add-memory-button"
            onClick={() => navigate('/add-memory')}
          >
            + Add Memory
          </Button>

        </div>
      ) : (
        <div className="empty-gallery">
          <h2>Welcome to Little Moments ♡</h2>

          <p>Create a baby profile to get started.</p>

           {/* Reusable button navigates to Baby Profile page */}
          <Button
            onClick={() => navigate('/profile')}
            className="add-memory-button"
          >
            Create Baby Profile
          </Button>
        </div>
      )}

      {/* Displays all saved memories */}
      <div className="memories-section">

        <h2>Your Baby's Memories</h2>

        <MemoryList 
          memories={memories}
          onDelete={onMemoryDelete}
        />

      </div>

    </section>
  )
}

export default Gallery

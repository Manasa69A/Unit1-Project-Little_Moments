import { useNavigate } from "react-router"
import './Gallery.css'

function Gallery({ babyProfile }) {
  const navigate = useNavigate()

  return (
    <section className="gallery-page">

      {babyProfile ? (
        <div className="welcome-card">

          <div className="welcome-profile">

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

          <button
            className="add-memory-button"
            onClick={() => navigate('/add-memory')}
          >
            + Add Memory
          </button>

        </div>
      ) : (
        <div className="empty-gallery">
          <h2>Welcome to Little Moments ♡</h2>

          <p>Create a baby profile to get started.</p>

          <button
            onClick={() => navigate('/profile')}
            className="add-memory-button"
          >
            Create Baby Profile
          </button>
        </div>
      )}

      <div className="memories-section">
        <h2>Your Baby's Memories</h2>

        <p>Your saved photos and special moments will appear here.</p>
      </div>

    </section>
  )
}

export default Gallery

function Gallery({ babyProfile }) {


  return (
    <section className="gallery-page">

      {/* Baby welcome section */}
      {babyProfile ? (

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
      ) :(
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



    </section>
  )
}

export default Gallery
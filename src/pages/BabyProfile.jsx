import { useState } from 'react'
import { useNavigate } from 'react-router'
import './BabyProfile.css'

function BabyProfile({ onProfileSave } ) {
  const navigate = useNavigate()

  const [babyName, setBabyName] = useState('')
  const [dateOfBirth, setDateOfBirth] = useState('')
  const [photo, setPhoto] = useState(null)
  const [photoPreview, setPhotoPreview] = useState('')
  // Stores the name validation error message
  const [nameError, setNameError] = useState('')

  function handlePhotoChange(event) {
    const selectedFile = event.target.files[0]

    if (selectedFile) {
      setPhoto(selectedFile)
      setPhotoPreview(URL.createObjectURL(selectedFile))
    }
  }
  
  // Runs when the user clicks the Save Profile button
  function handleSubmit(event) {
  event.preventDefault()
  
  // Prevent saving if the name is empty or invalid
  if (!/^[a-zA-Z\s]+$/.test(babyName.trim())) {
    setNameError('Please enter a valid name using letters only.')
    return  //stops the function, so the profile will not be saved if the name is invalid.
  }

  const babyProfile = {
    babyName: babyName.trim(),
    dateOfBirth,
    photoPreview
  }
  
  // Sends the profile information to the parent App component
  onProfileSave(babyProfile)

  navigate('/gallery')
}

  function handleCancel() {
    navigate('/')
  }

  return (
    <section className="profile-page">

      <div className="profile-card">

        <h2>Create Baby Profile ♡</h2>

        <p className="profile-description">
          Let's create a special space for your baby's memories.
        </p>

        <form onSubmit={handleSubmit}>

          <div className="photo-upload">
            {photoPreview ? (
              <img
                src={photoPreview}
                alt="Baby profile preview"
                className="profile-preview"
              />
            ) : (
              <div className="photo-placeholder">
                ♡
                <p>Upload Baby Photo</p>
              </div>
            )}

            <input
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="babyName">Baby's Name</label>

            <input
              type="text"
              id="babyName"
              value={babyName}
              onChange={(event) => {const value = event.target.value
               // Allow only letters and spaces
                 if (/^[a-zA-Z\s]*$/.test(value)) {
                   setBabyName(value)
                   setNameError('')
                  } else {
                    setNameError(
                      'Please enter letters only. Numbers and special characters are not allowed.'
                    )
                  } 
                }
              }
              placeholder="Enter baby's name"
              required
            />
            {/* Shows an error when the name contains invalid characters */}
            {nameError && (
               <p className="error-message">{nameError}</p>
              )
            }
          </div>

          <div className="form-group">
            <label htmlFor="dateOfBirth">Date of Birth</label>

            <input
              type="date"
              id="dateOfBirth"
              value={dateOfBirth}
              onChange={(event) => setDateOfBirth(event.target.value)}
              required
            />
          </div>

          <div className="form-buttons">

            <button
              type="button"
              className="cancel-button"
              onClick={handleCancel}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="save-button"
            >
              Save Profile
            </button>

          </div>

        </form>

      </div>

    </section>
  )
}

export default BabyProfile
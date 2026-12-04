import { useState } from "react";

function BabyProfileForm({ onSave }) {
  const [name, setName] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [profilePicture, setProfilePicture] = useState(null);
  const [error, setError] = useState("");

  const today = new Date().toISOString().split("T")[0];

  function handleSubmit(event) {
    event.preventDefault();

    // Check that all required fields are filled
    if (!name.trim() || !dateOfBirth || !profilePicture) {
      setError("Please complete all fields and upload a picture.");
      return;
    }

    // Make sure the selected file is an image
    if (!profilePicture.type.startsWith("image/")) {
      setError("Please upload a valid image file.");
      return;
    }

    // Send the profile information to the parent component
    const newProfile = {
      name: name.trim(),
      dateOfBirth: dateOfBirth,
      imageUrl: URL.createObjectURL(profilePicture),
    };

    onSave(newProfile);
  }

  return (
    <div className="form-container">
      <h2>Create Baby Profile</h2>
      <p>Save your baby's details to get started.</p>

      <form onSubmit={handleSubmit}>
        <label htmlFor="babyName">Baby's Name</label>
        <input
          id="babyName"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Enter baby's name"
          required
        />

        <label htmlFor="dateOfBirth">Date of Birth</label>
        <input
          id="dateOfBirth"
          type="date"
          value={dateOfBirth}
          onChange={(event) => setDateOfBirth(event.target.value)}
          max={today}
          required
        />

        <label htmlFor="profilePicture">Profile Picture</label>
        <input
          id="profilePicture"
          type="file"
          accept="image/*"
          onChange={(event) =>
            setProfilePicture(event.target.files[0])
          }
          required
        />

        {error && <p className="error-message">{error}</p>}

        <button type="submit">Save Baby Profile</button>
      </form>
    </div>
  );
}

export default BabyProfileForm;
function BabyProfile({ profile }) {
  return (
    <div className="profile-container">
      <h2>Welcome to Little Moments!</h2>

      <img
        src={profile.imageUrl}
        alt="Baby profile"
        className="profile-picture"
      />

      <h3>{profile.name}</h3>

      <p>
        Date of Birth: {profile.dateOfBirth}
      </p>

      <p>Your baby's special memories start here! ❤️</p>
    </div>
  );
}

export default BabyProfile;
import "./Profile.css";
import profilePic from "../../logo/jax.jpeg"; 

const Profile = () => {
  return (
    <main className="main-content">
      <section className="traveler-profile site__section">
        <img
          className="traveler-profile__image"
          src={profilePic} 
          alt="Avatar"
        />

        <div className="traveler-profile__details">
          <h1 className="traveler-profile__name">quaso</h1>

          <button
            aria-label="Edit traveler profile"
            className="traveler-profile__edit-btn"
            type="button"
          ></button>

          <p className="traveler-profile__bio">PhD in Information Technology</p>
        </div>

        <button
          aria-label="Add new place"
          className="traveler-profile__add-place-btn"
          type="button"
        ></button>
      </section>

      <section className="places-gallery site__section">
        <ul className="places-gallery__list"></ul>
      </section>
    </main>
  );
};

export default Profile;

import "./Profile.css";
import profilePic from "../../logo/jax.jpeg";

const Profile = ({ openAddModal }) => {
  return (
    <section className="traveler-profile site__section">
      <img className="traveler-profile__image" src={profilePic} alt="Avatar" />

      <div className="traveler-profile__details">
        <h1 className="traveler-profile__name">quaso</h1>

        <button
          aria-label="Edit traveler profile"
          className="traveler-profile__edit-btn"
          type="button"
        ></button>

        <p className="traveler-profile__bio">PhD in Information Technology</p>
      </div>

      {/* ESTE BOTÓN ABRE EL MODAL */}
      <button
        aria-label="Add new place"
        className="traveler-profile__add-place-btn"
        type="button"
        onClick={openAddModal}
      ></button>
    </section>
  );
};

export default Profile;

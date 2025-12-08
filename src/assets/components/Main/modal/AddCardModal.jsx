import "./AddCardModal.css";
import { useState } from "react";

const AddCardModal = ({ isOpen, onClose, onAdd }) => {
  const [name, setName] = useState("");
  const [link, setLink] = useState("");
  const [description, setDescription] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !link || !description) {
      alert("Todos los campos son obligatorios");
      return;
    }

    onAdd({ name, link, description });
    setName("");
    setLink("");
    setDescription("");
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <button className="modal-close" onClick={onClose}>✕</button>

        <h2 className="modal-title">Agregar Nueva Tarjeta</h2>

        <form onSubmit={handleSubmit} className="modal-form">
          <input
            type="text"
            placeholder="Nombre"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="text"
            placeholder="URL de imagen"
            value={link}
            onChange={(e) => setLink(e.target.value)}
          />

          <textarea
            placeholder="Descripción"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <button type="submit" className="modal-submit">Crear</button>
        </form>
      </div>
    </div>
  );
};

export default AddCardModal;

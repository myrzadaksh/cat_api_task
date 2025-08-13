// src/components/CatModal.jsx
export default function CatModal({ cat, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <img src={cat.url} alt="big cat" className="modal-img" />
        <button className="close-btn" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

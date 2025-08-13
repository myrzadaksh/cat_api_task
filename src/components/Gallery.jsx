export default function Gallery({ cats, onSelect }) {
  return (
    <div className="gallery">
      {cats.map((cat) => (
        <img
          key={cat.id}
          src={cat.url}
          alt="cat"
          className="cat-img"
          onClick={() => onSelect(cat)}
        />
      ))}
    </div>
  );
}

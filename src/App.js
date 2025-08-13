import { useState, useEffect } from "react";
import { CatService } from "./services/CatService";
import Gallery from "./components/Gallery";
import CatModal from "./components/CatModal";
import "./index.css";

export default function App() {
  const [cats, setCats] = useState([]);
  const [selectedCat, setSelectedCat] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchCats = async () => {
    setLoading(true);
    try {
      const data = await CatService.getCats();
      setCats(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCats();
  }, []);

  return (
    <div className="app">
      <h1>😺 Cat Gallery</h1>
      <button onClick={fetchCats} className="refresh-btn">
        Update
      </button>

      {loading ? <p>Загрузка...</p> : <Gallery cats={cats} onSelect={setSelectedCat} />}

      {selectedCat && (
        <CatModal cat={selectedCat} onClose={() => setSelectedCat(null)} />
      )}
    </div>
  );
}

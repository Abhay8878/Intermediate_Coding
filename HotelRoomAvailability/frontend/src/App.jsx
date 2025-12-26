import { useEffect, useState, useCallback } from "react";
import "./App.css";

function App() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(false);
  const [type, setType] = useState("");
  const [available, setAvailable] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  const fetchRooms = useCallback(async () => {
    const minLoadingTime = 500;
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:5000/api/rooms?type=${type}&available=${available}&page=${page}`);
      const data = await res.json();
      setRooms(data.rooms);
      setTotal(data.total);
    } catch (error) {
      console.error("Error fetching rooms:", error);
    } finally {
      const elapsed = Date.now()
      const remaining = minLoadingTime-elapsed;
      if(remaining>0){
        setTimeout(() => setLoading(false),remaining)
      }
      else{
        setLoading(false);
      }
    }
  }, [type, available, page]);

  useEffect(() => {
    fetchRooms();
  }, [fetchRooms]);

  return (
    <div className="container">
      <h1>Hotel Room Dashboard</h1>

      
      <div className="filters">
        <select onChange={(e) => setType(e.target.value)}>
          <option value="">All Types</option>
          <option value="Single">Single</option>
          <option value="Double">Double</option>
          <option value="Suite">Suite</option>
        </select>

        <select onChange={(e) => setAvailable(e.target.value)}>
          <option value="">All</option>
          <option value="true">Available</option>
          <option value="false">Unavailable</option>
        </select>
      </div>

    
      {loading ? (
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading rooms...</p>
        </div>
      ) : (
        <div className="rooms">
          {rooms.map((room) => (
            <div className="room-card" key={room.id}>
              <h3>{room.type}</h3>
              <p>Price: {room.price}</p>
              <p>Status: {room.available ? "Available" : "Booked"}</p>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      <div className="pagination">
        <button disabled={page === 1} onClick={() => setPage(page - 1)}>
          Prev
        </button>
        <span>Page {page}</span>
        <button
          disabled={page * 4 >= total}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default App;

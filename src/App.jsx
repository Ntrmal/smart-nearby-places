import { useState, useEffect, useRef } from "react";
import MoodSelector from "./components/MoodSelector";
import MapView from "./components/MapView";
import { fetchNearbyPlaces } from "./sevices/placeService";
import { filterPlacesByMood } from "./utils/filterPlaces";
import { getDistanceInKm } from "./utils/distance";

function App() {
  const [mood, setMood] = useState("");
  const [location, setLocation] = useState(null);
  const [error, setError] = useState("");
  const [map, setMap] = useState(null);
  const [places, setPlaces] = useState([]);
  const [selectedPlaceId, setSelectedPlaceId] = useState(null);

  const carouselRef = useRef(null);

  /* ---------------- FETCH PLACES ---------------- */
  useEffect(() => {
    if (map && location && mood) {
      fetchNearbyPlaces(map, location, mood, setPlaces);
    }
  }, [map, location, mood]);

  /* ---------------- FILTER ---------------- */
  const filteredPlaces = filterPlacesByMood(places, mood);

  /* ---------------- DISTANCE ---------------- */
  const placesWithDistance = location
    ? filteredPlaces.map((place) => {
        const lat = place.geometry.location.lat();
        const lng = place.geometry.location.lng();

        return {
          ...place,
          distance: getDistanceInKm(
            location.lat,
            location.lng,
            lat,
            lng
          ),
        };
      })
    : [];

  /* ---------------- SORT ---------------- */
  const sortedPlaces = [...placesWithDistance].sort(
    (a, b) => a.distance - b.distance
  );

  /* ---------------- MAP PAN ON SELECT ---------------- */
  useEffect(() => {
    if (!map || !selectedPlaceId) return;

    const selectedPlace = sortedPlaces.find(
      (p) => p.place_id === selectedPlaceId
    );

    if (!selectedPlace) return;

    const lat = selectedPlace.geometry.location.lat();
    const lng = selectedPlace.geometry.location.lng();

    map.panTo({ lat, lng });
    map.setZoom(15);
  }, [selectedPlaceId, map, sortedPlaces]);

  /* ---------------- LOCATION ---------------- */
  const getUserLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
        setError("");
      },
      () => setError("Location permission denied")
    );
  };

  /* ---------------- UI ---------------- */
  return (
    <div className="app-container">
      {/* HEADER */}
      <header className="app-header">
        <h1>Smart Nearby Places</h1>
        <p>Discover the best places around you based on your mood</p>
      </header>

      {/* ACTION CARD */}
      <div className="card action-card">
        <button className="location-btn" onClick={getUserLocation}>
          Use My Location 📍
        </button>

        <MoodSelector onSelect={setMood} />

        {mood && (
          <p className="place-meta">Selected mood: {mood}</p>
        )}
      </div>

      {/* MAP */}
      {location && (
        <div className="card">
          <MapView
            location={location}
            places={sortedPlaces.slice(0, 10)}
            onMapLoad={(mapInstance) => setMap(mapInstance)}
          />
        </div>
      )}

      {/* RECOMMENDED PLACES */}
      <section className="places-section">
        <h2>Recommended Nearby Places</h2>

        {sortedPlaces.length === 0 && mood && (
          <p className="place-meta">No places found.</p>
        )}

        <div className="carousel-wrapper">
          <div className="carousel" ref={carouselRef}>
            {sortedPlaces.map((place, index) => {
              const isSelected =
                selectedPlaceId === place.place_id;

              return (
                <div
                  key={place.place_id}
                  className={`carousel-card
                    ${index === 0 ? "carousel-recommended" : ""}
                    ${isSelected ? "carousel-selected" : ""}
                  `}
                  onClick={(e) => {
                    setSelectedPlaceId(place.place_id);

                    e.currentTarget.scrollIntoView({
                      behavior: "smooth",
                      inline: "center",
                      block: "nearest",
                    });
                  }}
                >
                  <p className="place-title">{place.name}</p>
                  <p className="place-meta">
                    ⭐ {place.rating || "N/A"}
                  </p>
                  <p className="place-meta">
                    📍 {place.distance.toFixed(2)} km away
                  </p>

                  {index === 0 && (
                    <p className="place-meta">🔥 Best Match</p>
                  )}
                  {isSelected && (
                    <p className="place-meta">✨ Selected</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}

export default App;

import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";
import "./MapView.css";

const containerStyle = {
  width: "100%",
  height: "100%",
};

const libraries = ["places"];

function MapView({ location, places = [], onMapLoad }) {
  console.log(
  "Google Maps API key:",
  import.meta.env.VITE_GOOGLE_MAPS_API_KEY
);
    return (
    
    <LoadScript
      googleMapsApiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY}

      libraries={libraries}
    >
      <div className="map-wrapper">
        <div className="map-card">
          <GoogleMap
            mapContainerStyle={containerStyle}
            center={location}
            zoom={14}
            onLoad={onMapLoad}
          >
            {/* User marker */}
            <Marker position={location} label="You" />

            {/* Place markers */}
            {places.map((place) => (
              <Marker
                key={place.place_id}
                position={{
                  lat: place.geometry.location.lat(),
                  lng: place.geometry.location.lng(),
                }}
                title={place.name}
              />
            ))}
          </GoogleMap>
        </div>
      </div>
    </LoadScript>
  );
}

export default MapView;

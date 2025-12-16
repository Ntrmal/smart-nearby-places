export const fetchNearbyPlaces = async (map, location, mood, callback) => {
  if (!map || !location || !mood) return;

  try {
    const service = new window.google.maps.places.PlacesService(map);

    const moodQueryMap = {
      work: "cafe",
      date: "restaurant",
      quick: "fast food",
      budget: "cheap restaurant",
    };

    const request = {
      location,
      radius: 3000,
      query: moodQueryMap[mood] || "restaurant",
    };

    service.textSearch(request, (results, status) => {
      if (status === window.google.maps.places.PlacesServiceStatus.OK) {
        callback(results);
      } else {
        console.error("Places search failed:", status);
        callback([]);
      }
    });
  } catch (err) {
    console.error("Places API error:", err);
    callback([]);
  }
};

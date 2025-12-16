export const filterPlacesByMood = (places, mood) => {
  if (!places || places.length === 0) return [];

  switch (mood) {
    case "work":
      return places.filter(
        (p) => (p.rating ?? 0) >= 3.5
      );

    case "date":
      return places.filter(
        (p) => (p.rating ?? 0) >= 4
      );

    case "quick":
      return places.filter(
        (p) => (p.user_ratings_total ?? 0) > 10
      );

    case "budget":
      return places.filter(
        (p) => p.price_level !== undefined
      );

    default:
      return places;
  }
};

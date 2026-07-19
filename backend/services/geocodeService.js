const axios = require("axios");

exports.getCoordinates = async (place) => {
  const response = await axios.get(
    "https://nominatim.openstreetmap.org/search",
    {
      params: {
        q: place,
        format: "json",
        limit: 1,
      },
      headers: {
        "User-Agent": "TithiBirthdayFinder/1.0",
      },
    }
  );

  if (!response.data.length) {
    throw new Error("Location not found");
  }

  return {
    lat: response.data[0].lat,
    lon: response.data[0].lon,
  };
};
const {
  getCoordinates,
} = require("../services/geocodeService");

const {
  getPanchangData,
} = require("../services/panchangService");

exports.getPanchang = async (req, res) => {
  try {
    const { dob, time, place } = req.body;

    const coordinates =
      await getCoordinates(place);

    const panchang =
      await getPanchangData(
        dob,
        time,
        coordinates.lat,
        coordinates.lon
      );

    res.json(panchang);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Something went wrong",
    });
  }
};
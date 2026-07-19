const { getAyanamsa } = require("./ayanamsa");

/**
 * Converts Tropical Longitude
 * to Sidereal Longitude
 */

function getSiderealLongitude(tropicalLongitude, date) {
  const ayanamsa = getAyanamsa(date);

  let sidereal = tropicalLongitude - ayanamsa;

  if (sidereal < 0) {
    sidereal += 360;
  }

  if (sidereal >= 360) {
    sidereal -= 360;
  }

  return sidereal;
}

module.exports = {
  getSiderealLongitude,
};
/**
 * Approximate Lahiri Ayanamsa
 * Returns the ayanamsa in degrees.
 */

function getAyanamsa(date) {
  const year =
    date.getUTCFullYear() +
    (date.getUTCMonth() + 1) / 12 +
    date.getUTCDate() / 365.25;

  // Lahiri ayanamsa approximation
  const ayanamsa = 22.460148 + 1.396042 * ((year - 1900) / 100);

  return ayanamsa;
}

module.exports = {
  getAyanamsa,
};
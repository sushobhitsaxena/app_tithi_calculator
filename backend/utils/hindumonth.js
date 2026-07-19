const Astronomy = require("astronomy-engine");
const { getSiderealLongitude } = require("./sidereal");

const MONTHS = [
  "Vaishakha",      // Mesha (Aries)
  "Jyeshtha",       // Vrishabha (Taurus)
  "Ashadha",        // Mithuna (Gemini)
  "Shravana",       // Karka (Cancer)
  "Bhadrapada",     // Simha (Leo)
  "Ashwin",         // Kanya (Virgo)
  "Kartika",        // Tula (Libra)
  "Margashirsha",   // Vrischika (Scorpio)
  "Pausha",         // Dhanu (Sagittarius)
  "Magha",          // Makara (Capricorn)
  "Phalguna",       // Kumbha (Aquarius)
  "Chaitra"         // Meena (Pisces)
];

function getHinduMonth(previousNewMoon) {
  const sun = Astronomy.SunPosition(previousNewMoon.date);

  const siderealSun = getSiderealLongitude(
    sun.elon,
    previousNewMoon.date
  );

  const rashi = Math.floor(siderealSun / 30);

  return {
    month: MONTHS[rashi],
    sunSiderealLongitude: siderealSun,
    rashiNumber: rashi + 1
  };
}

module.exports = {
  getHinduMonth
};
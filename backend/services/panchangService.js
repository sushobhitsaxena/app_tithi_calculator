const Astronomy = require("astronomy-engine");
const { getTithi } = require("../utils/tithi");

const { getNakshatra } = require("../utils/nakshatra");

const { getYoga } = require("../utils/yoga");

const { getPaksha } = require("../utils/paksha");

const { getMoonRashi } = require("../utils/rashi");

const { getKarana } = require("../utils/karana");

const { getSunRashi } = require("../utils/sunRashi");

const { getPreviousNewMoon } = require("../utils/newMoon");
const { getHinduMonth } = require("../utils/hindumonth");

exports.getPanchangData = async (dob, time, lat, lon) => {
  try {
    // Create Date object
    const dateTime = new Date(`${dob}T${time}:00Z`);

    // Astronomy calculations
    const phaseAngle = Astronomy.MoonPhase(dateTime);

    const moon = Astronomy.EclipticGeoMoon(dateTime);
    const sun = Astronomy.SunPosition(dateTime);

    const moonLongitude = moon.lon;
    const sunLongitude = sun.elon;

    const { getSiderealLongitude } = require("../utils/sidereal");

const siderealMoonLongitude = getSiderealLongitude(
  moonLongitude,
  dateTime
);

const siderealSunLongitude = getSiderealLongitude(
  sunLongitude,
  dateTime
);

const previousNewMoon = getPreviousNewMoon(dateTime);

const hinduMonth = getHinduMonth(previousNewMoon);

console.log(previousNewMoon);

console.log("Moon Tropical :", moonLongitude);
console.log("Moon Sidereal :", siderealMoonLongitude);

console.log("Sun Tropical :", sunLongitude);
console.log("Sun Sidereal :", siderealSunLongitude);

    // Calculate Tithi
    const tithi = getTithi(phaseAngle);

    const paksha = getPaksha(tithi.number);


  const nakshatra = getNakshatra(siderealMoonLongitude);

    const yoga = getYoga(sunLongitude, moonLongitude);

    const moonRashi = getMoonRashi(siderealMoonLongitude);
    
    const karana = getKarana(phaseAngle);

    const sunRashi = getSunRashi(siderealSunLongitude);


    return {
      tithi: tithi.name,
      tithiNumber: tithi.number,
       nakshatra: nakshatra.name,
       paksha,
  nakshatraNumber: nakshatra.number,

  yoga: yoga.name,
  yogaNumber: yoga.number,

 moonRashi: moonRashi.name,
    moonRashiNumber: moonRashi.number,

      karana: karana.name,
    karanaNumber: karana.number,

       sunRashi: sunRashi.name,
    sunRashiNumber: sunRashi.number,

    month: hinduMonth.month,
    
      phaseAngle,
      moonLongitude,
      sunLongitude,
      latitude: lat,
      longitude: lon
    };

  } catch (err) {
    console.error(err);

    return {
      error: err.message
    };
  }
};
const Astronomy = require("astronomy-engine");

/**
 * Finds the previous New Moon
 * Accuracy: ~1 minute
 */
function getPreviousNewMoon(date) {
  let current = new Date(date);

  // -------- Phase 1 --------
  // Search backwards hour by hour
  while (true) {
    const phase = Astronomy.MoonPhase(current);

    if (phase < 1 || phase > 359) {
      break;
    }

    current.setHours(current.getHours() - 1);
  }

  // -------- Phase 2 --------
  // Refine by minutes
  for (let i = 0; i < 60; i++) {
    const phase = Astronomy.MoonPhase(current);

    if (phase < 0.05 || phase > 359.95) {
      return {
        date: new Date(current),
        phase,
      };
    }

    current.setMinutes(current.getMinutes() - 1);
  }

  return {
    date: new Date(current),
    phase: Astronomy.MoonPhase(current),
  };
}

module.exports = {
  getPreviousNewMoon,
};
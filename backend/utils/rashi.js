const RASHIS = [
  "Mesha (Aries)",
  "Vrishabha (Taurus)",
  "Mithuna (Gemini)",
  "Karka (Cancer)",
  "Simha (Leo)",
  "Kanya (Virgo)",
  "Tula (Libra)",
  "Vrischika (Scorpio)",
  "Dhanu (Sagittarius)",
  "Makara (Capricorn)",
  "Kumbha (Aquarius)",
  "Meena (Pisces)"
];

function getMoonRashi(moonLongitude) {
  const span = 360 / 12; // 30 degrees per rashi

  const index = Math.floor(moonLongitude / span);

  return {
    number: index + 1,
    name: RASHIS[index]
  };
}

module.exports = {
  getMoonRashi
};
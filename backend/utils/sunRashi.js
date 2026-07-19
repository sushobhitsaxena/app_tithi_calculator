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

function getSunRashi(sunLongitude) {
  const span = 360 / 12;

  const index = Math.floor(sunLongitude / span);

  return {
    number: index + 1,
    name: RASHIS[index]
  };
}

module.exports = {
  getSunRashi
};
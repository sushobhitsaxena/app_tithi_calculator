const KARANAS = [
  "Bava",
  "Balava",
  "Kaulava",
  "Taitila",
  "Garaja",
  "Vanija",
  "Vishti (Bhadra)"
];

function getKarana(phaseAngle) {
  // Every Karana spans 6 degrees
  const karanaNumber = Math.floor(phaseAngle / 6) + 1;

  // Repeat the first 7 Karanas
  const index = (karanaNumber - 1) % 7;

  return {
    number: karanaNumber,
    name: KARANAS[index]
  };
}

module.exports = {
  getKarana
};
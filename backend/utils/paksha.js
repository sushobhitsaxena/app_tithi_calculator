function getPaksha(tithiNumber) {
  return tithiNumber <= 15
    ? "Shukla Paksha"
    : "Krishna Paksha";
}

module.exports = {
  getPaksha
};
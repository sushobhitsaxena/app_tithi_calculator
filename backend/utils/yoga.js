const YOGAS = [
  "Vishkumbha",
  "Priti",
  "Ayushman",
  "Saubhagya",
  "Shobhana",
  "Atiganda",
  "Sukarma",
  "Dhriti",
  "Shoola",
  "Ganda",
  "Vriddhi",
  "Dhruva",
  "Vyaghata",
  "Harshana",
  "Vajra",
  "Siddhi",
  "Vyatipata",
  "Variyana",
  "Parigha",
  "Shiva",
  "Siddha",
  "Sadhya",
  "Shubha",
  "Shukla",
  "Brahma",
  "Indra",
  "Vaidhriti"
];

function getYoga(sunLongitude, moonLongitude) {
  const yogaAngle = (sunLongitude + moonLongitude) % 360;

  const span = 360 / 27;

  const index = Math.floor(yogaAngle / span);

  return {
    number: index + 1,
    name: YOGAS[index],
    angle: yogaAngle
  };
}

module.exports = {
  getYoga
};
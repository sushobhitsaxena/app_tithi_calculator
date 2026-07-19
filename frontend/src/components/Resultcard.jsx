function ResultCard({ result }) {
  const items = [
    {
      title: "Tithi",
      value: result.tithi,
      icon: "🌙",
    },
    {
      title: "Paksha",
      value: result.paksha,
      icon: "🌗",
    },
    {
      title: "Nakshatra",
      value: result.nakshatra,
      icon: "✨",
    },
    {
      title: "Yoga",
      value: result.yoga,
      icon: "🪷",
    },
    {
      title: "Karana",
      value: result.karana,
      icon: "🔯",
    },
    {
      title: "Moon Rashi",
      value: result.moonRashi,
      icon: "♈",
    },
    {
      title: "Sun Rashi",
      value: result.sunRashi,
      icon: "☀️",
    },
    {
      title: "Hindu Month",
      value: result.month,
      icon: "📅",
    },
    {
      title: "Tithi Number",
      value: result.tithiNumber,
      icon: "🔢",
    },
  ];

  return (
    <div className="mt-20 mb-20">
      <h2 className="text-5xl font-bold text-center mb-12 text-slate-800">
        Your Panchang Details
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
        {items.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-3xl p-8 shadow-xl text-center border border-orange-100 hover:shadow-2xl transition"
          >
            <div className="text-5xl mb-4">{item.icon}</div>

            <h3 className="text-2xl font-bold mb-3">
              {item.title}
            </h3>

            <p className="text-lg text-slate-600 break-words">
              {item.value || "--"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ResultCard;
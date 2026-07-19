import { useState } from "react";
import ResultCard from "./ResultCard";
import { getPanchang } from "../services/api";

function BirthForm() {
  const [result, setResult] = useState(null);

  const [formData, setFormData] = useState({
    dob: "",
    time: "",
    place: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = await getPanchang(formData);

      setResult(data);
    } catch (error) {
      console.error("Error fetching Panchang data:", error);

      alert("Failed to fetch Panchang data");
    }
  };

  return (
    <div className="flex justify-center py-16 px-4">
      <div className="w-full max-w-3xl">
        
        {/* Heading */}
        <div className="text-center mb-10">
          <div className="text-7xl mb-4">🕉️</div>

          <h1 className="text-5xl font-bold text-slate-800 mb-3">
            Find Your Birth Tithi
          </h1>

          <p className="text-lg text-slate-600">
            Discover your Hindu Panchang details and birth tithi
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white shadow-2xl rounded-3xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* DOB */}
            <div>
              <label className="block text-lg font-semibold mb-2">
                Date of Birth
              </label>

              <input
                type="date"
                className="w-full p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                value={formData.dob}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    dob: e.target.value,
                  })
                }
                required
              />
            </div>

            {/* Time */}
            <div>
              <label className="block text-lg font-semibold mb-2">
                Time of Birth
              </label>

              <input
                type="time"
                className="w-full p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                value={formData.time}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    time: e.target.value,
                  })
                }
                required
              />
            </div>

            {/* Place */}
            <div>
              <label className="block text-lg font-semibold mb-2">
                Birth Place
              </label>

              <input
                type="text"
                placeholder="Delhi"
                className="w-full p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                value={formData.place}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    place: e.target.value,
                  })
                }
                required
              />
            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full bg-orange-600 hover:bg-orange-700 transition-all text-white text-xl font-bold py-4 rounded-xl"
            >
              ✨ Find Tithi
            </button>
          </form>
        </div>

        {/* Result Section */}
        {result && (
          <div className="mt-12">
            <ResultCard result={result} />
          </div>
        )}
      </div>
    </div>
  );
}

export default BirthForm;
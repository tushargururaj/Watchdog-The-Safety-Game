import { useState } from "react";

const incidentTypes = [
  { id: "bike_theft", icon: "🚲", label: "Bike Theft" },
  { id: "car_break_in", icon: "🚗", label: "Car Break-in" },
  { id: "burglary", icon: "🏠", label: "Burglary" },
  { id: "suspicious_activity", icon: "👤", label: "Suspicious Activity" },
];

export default function Woof() {
  const [selectedType, setSelectedType] = useState<string>("");
  const [location, setLocation] = useState<string>("");
  const [description, setDescription] = useState<string>("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedType || !location || !description) {
      alert("Please fill in all fields");
      return;
    }

    try {
      const response = await fetch("/api/reports", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          incidentType: selectedType,
          location,
          description,
        }),
      });

      if (response.ok) {
        alert("Report submitted successfully! You earned 10 Kibble Points!");
        setSelectedType("");
        setLocation("");
        setDescription("");
      } else {
        alert("Failed to submit report. Please try again.");
      }
    } catch (error) {
      alert("Error submitting report. Please try again.");
    }
  };

  const handleGetCurrentLocation = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation(`${position.coords.latitude.toFixed(6)}, ${position.coords.longitude.toFixed(6)}`);
          alert("Location captured!");
        },
        () => {
          alert("Could not get your location. Please enter it manually.");
        }
      );
    } else {
      alert("Geolocation is not supported by your browser.");
    }
  };

  return (
    <div className="min-h-screen bg-white text-black p-8 pt-24">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center text-4xl mx-auto mb-6">
            🐺
          </div>
          <h1 className="text-4xl font-bold mb-4 text-black">Woof! Report an Incident</h1>
          <p className="text-xl text-gray-600">Help keep your community safe by reporting suspicious activity</p>
        </div>

        <div className="bg-blue-50 rounded-3xl shadow-xl border-2 border-blue-200 p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Location Input */}
            <div className="space-y-2">
              <label className="flex items-center text-lg font-semibold text-black">
                <span className="mr-2">📍</span>
                Location
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Enter address or use current location..."
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 text-black"
                required
              />
              <button
                type="button"
                onClick={handleGetCurrentLocation}
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                📍 Use My Current Location
              </button>
            </div>

            {/* Incident Type */}
            <div className="space-y-2">
              <label className="flex items-center text-lg font-semibold text-black">
                <span className="mr-2">🚨</span>
                Incident Type
              </label>
              <div className="grid grid-cols-2 gap-3">
                {incidentTypes.map((type) => (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setSelectedType(type.id)}
                    className={`p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                      selectedType === type.id
                        ? "border-blue-500 bg-blue-100"
                        : "border-gray-300 bg-white hover:border-blue-500 hover:bg-blue-50"
                    }`}
                  >
                    <div className="text-2xl mb-1">{type.icon}</div>
                    <div className="font-medium text-black">{type.label}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <label className="flex items-center text-lg font-semibold text-black">
                <span className="mr-2">📝</span>
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                placeholder="Describe what happened..."
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 text-black resize-none"
                required
              />
            </div>

            {/* AI Analysis Preview */}
            <div className="bg-gray-100 rounded-xl p-4 border-l-4 border-blue-500">
              <div className="flex items-center mb-2">
                <span className="mr-2">🤖</span>
                <span className="font-semibold text-gray-700">AI Analysis</span>
              </div>
              <p className="text-sm text-gray-600">Our AI will automatically analyze your description to categorize the incident and detect patterns in your area.</p>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              <span className="mr-2">🚀</span>
              Submit Report & Earn 10 Kibble Points!
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
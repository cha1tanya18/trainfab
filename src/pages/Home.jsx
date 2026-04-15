import React from "react";

function Home() {
  return (
    <div className="bg-gray-100 min-h-screen">

      {/* Hero Section */}
      <section className="text-center py-20 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <h1 className="text-5xl font-bold">
          Smart Parking System 🚗
        </h1>
        <p className="mt-4 text-lg">
          Find and book parking slots easily in real-time
        </p>

        <button className="mt-6 px-6 py-3 bg-green-500 rounded-lg text-white font-semibold hover:bg-green-600 transition">
          Find Parking
        </button>
      </section>

      {/* Features Section */}
      <section className="py-16 text-center">
        <h2 className="text-3xl font-bold text-gray-800">
          Our Features
        </h2>

        <div className="mt-10 flex flex-col md:flex-row justify-center items-center gap-8 px-6">

          {/* Feature 1 */}
          <div className="bg-white p-6 rounded-xl shadow-md w-72 hover:shadow-xl transition">
            <h3 className="text-xl font-semibold mb-2">⚡ Real-time Slots</h3>
            <p className="text-gray-600">
              Check available parking instantly
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-white p-6 rounded-xl shadow-md w-72 hover:shadow-xl transition">
            <h3 className="text-xl font-semibold mb-2">📱 Easy Booking</h3>
            <p className="text-gray-600">
              Book parking in one click
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-white p-6 rounded-xl shadow-md w-72 hover:shadow-xl transition">
            <h3 className="text-xl font-semibold mb-2">🔒 Secure Payment</h3>
            <p className="text-gray-600">
              Safe and fast payment system
            </p>
          </div>

        </div>
      </section>

    </div>
  );
}

export default Home;
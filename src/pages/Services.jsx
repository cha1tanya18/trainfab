function Services() {
  return (
    <div className="p-10 bg-gray-100 min-h-screen">
      <h1 className="text-4xl font-bold text-center mb-10">
        Our Services 🚗
      </h1>

      <div className="grid md:grid-cols-3 gap-8">

        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-xl font-semibold">📍 Find Parking</h2>
          <p className="text-gray-600 mt-2">
            Locate nearby parking spaces in real-time.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-xl font-semibold">🅿 Slot Booking</h2>
          <p className="text-gray-600 mt-2">
            Reserve your parking slot in advance.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-xl font-semibold">💳 Payments</h2>
          <p className="text-gray-600 mt-2">
            Secure online payment system.
          </p>
        </div>

      </div>
    </div>
  );
}

export default Services;
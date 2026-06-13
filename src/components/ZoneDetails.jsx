export default function ZoneDetails({ zone }) {
  if (!zone) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">
            🎟️
          </div>

          <h2 className="text-2xl font-bold">
            Select a Section
          </h2>

          <p className="text-gray-500 mt-2">
            Click any stadium section to
            view ticket information.
          </p>
        </div>
      </div>
    );
  }

  const statusConfig = {
    available: {
      label: "Available",
      bg: "bg-green-100",
      text: "text-green-700",
    },
    limited: {
      label: "Limited",
      bg: "bg-orange-100",
      text: "text-orange-700",
    },
    almost_sold_out: {
      label: "Almost Sold Out",
      bg: "bg-red-100",
      text: "text-red-700",
    },
    sold_out: {
      label: "Sold Out",
      bg: "bg-red-100",
      text: "text-red-700",
    },
    coming_soon: {
      label: "Coming Soon",
      bg: "bg-gray-100",
      text: "text-gray-700",
    },
  };

  const status =
    statusConfig[zone.status];

  const soldPercentage = Math.round(
    ((zone.capacity -
      zone.availableSeats) /
      zone.capacity) *
      100
  );

  return (
    <div className="h-full flex flex-col">
      {/* Header */}

      <div className="border-b pb-5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-gray-500">
              Section
            </p>

            <h2 className="text-3xl font-bold">
              {zone.name}
            </h2>

            <p className="text-gray-500 mt-1">
              {zone.category}
            </p>
          </div>

          <span
            className={`px-3 py-1 rounded-full text-sm font-medium ${status.bg} ${status.text}`}
          >
            {status.label}
          </span>
        </div>
      </div>

      {/* Price */}

      <div className="mt-6 bg-gradient-to-r from-green-600 to-green-500 text-white rounded-2xl p-5">
        <p className="opacity-80 text-sm">
          Ticket Price
        </p>

        <h3 className="text-4xl font-bold mt-1">
          ₹
          {zone.price.toLocaleString()}
        </h3>
      </div>

      {/* Description */}

      <div className="mt-6">
        <h4 className="font-semibold mb-2">
          Description
        </h4>

        <p className="text-gray-600 leading-relaxed">
          {zone.description}
        </p>
      </div>

      {/* Rating */}

      <div className="mt-6">
        <h4 className="font-semibold mb-2">
          View Rating
        </h4>

        <div className="text-yellow-500 text-xl">
          {"★".repeat(
            zone.viewRating
          )}
        </div>
      </div>

      {/* Stats */}

      <div className="grid grid-cols-2 gap-3 mt-6">
        <div className="bg-gray-50 p-4 rounded-xl">
          <p className="text-sm text-gray-500">
            Capacity
          </p>

          <p className="text-xl font-bold">
            {zone.capacity}
          </p>
        </div>

        <div className="bg-gray-50 p-4 rounded-xl">
          <p className="text-sm text-gray-500">
            Available
          </p>

          <p className="text-xl font-bold text-green-600">
            {zone.availableSeats}
          </p>
        </div>
      </div>

      {/* Occupancy */}

      <div className="mt-6">
        <div className="flex justify-between text-sm mb-2">
          <span>
            Occupancy
          </span>

          <span>
            {soldPercentage}%
          </span>
        </div>

        <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-green-500"
            style={{
              width: `${soldPercentage}%`,
            }}
          />
        </div>
      </div>

      {/* Features */}

      <div className="mt-6">
        <h4 className="font-semibold mb-3">
          Features
        </h4>

        <div className="space-y-2">
          {zone.features?.map(
            (
              feature,
              index
            ) => (
              <div
                key={index}
                className="flex items-center gap-2"
              >
                <span className="text-green-600">
                  ✓
                </span>

                <span>
                  {feature}
                </span>
              </div>
            )
          )}
        </div>
      </div>

      {/* CTA */}

      <div className="mt-auto pt-8">
        <button
          disabled={
            zone.status ===
              "sold_out" ||
            zone.status ===
              "coming_soon"
          }
          className={`w-full py-4 rounded-xl font-semibold transition ${
            zone.status ===
              "sold_out" ||
            zone.status ===
              "coming_soon"
              ? "bg-gray-300 cursor-not-allowed"
              : "bg-green-600 hover:bg-green-700 text-white"
          }`}
        >
          {zone.status ===
          "sold_out"
            ? "Sold Out"
            : zone.status ===
              "coming_soon"
            ? "Sales Open Soon"
            : "View Seats"}
        </button>
      </div>
    </div>
  );
}
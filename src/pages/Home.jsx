import { useState } from "react";

import StadiumCanvas from "../components/StadiumCanvas";
import ZoneDetails from "../components/ZoneDetails";

export default function Home() {
  const [selectedZone,
    setSelectedZone] =
    useState(null);

  return (
    <div className="min-h-screen bg-gray-100">

      <header className="bg-white border-b p-6">

        <h1 className="text-3xl font-bold">
          Stadium Ticket Booking
        </h1>

      </header>

      <div className="grid lg:grid-cols-[1fr_380px]">

        <div className="p-6">

          <div className="bg-white rounded-2xl shadow">

            <StadiumCanvas
              selectedZone={
                selectedZone
              }
              setSelectedZone={
                setSelectedZone
              }
            />

          </div>

        </div>

        <div className="bg-white border-l p-6">

          <ZoneDetails
            zone={selectedZone}
          />

        </div>

      </div>
    </div>
  );
}
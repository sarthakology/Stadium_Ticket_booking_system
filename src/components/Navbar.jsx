import { useState } from "react";
import {
  Heart,
  Share2,
  Search,
  User,
  Menu,
  X,
} from "lucide-react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] =
    useState(false);

  return (
    <header className="bg-white border-b">
      <div className="max-w-[1600px] mx-auto px-4 lg:px-8">
        <div className="h-24 flex items-center justify-between gap-6">
          {/* Left */}

          <div className="flex items-center gap-4 min-w-0">
            <div className="w-28 h-16 bg-lime-600 rounded-lg flex items-center justify-center text-white font-bold text-xs text-center leading-tight shrink-0">
              EL
              <br />
              CLASSICO
            </div>

            <div className="hidden sm:block min-w-0">
              <h1 className="font-bold text-xl text-gray-900 leading-tight">
                Barcelona vs Real Madrid -
                World Cup - Group C
                (Match 7)
              </h1>

              <p className="text-gray-600">
                Sat · Jun 13 · 6:00 PM
              </p>

              <p className="text-gray-800 font-medium">
                MetLife Stadium,
                East Rutherford,
                New Jersey, USA
              </p>
            </div>
          </div>

          {/* Desktop Right */}

          <div className="hidden lg:flex items-center gap-5">
            <button className="w-12 h-12 rounded-full border flex items-center justify-center hover:bg-gray-50">
              <Heart size={20} />
            </button>

            <button className="w-12 h-12 rounded-full border flex items-center justify-center hover:bg-gray-50">
              <Share2 size={20} />
            </button>

            <div className="flex items-center gap-3 border rounded-2xl px-4 h-14 flex-1 min-w-[250px] max-w-[550px]">
              <Search size={20} />

              <input
                type="text"
                placeholder="Search events, artists, teams and more"
                className="outline-none flex-1"
              />
            </div>

            <button className="font-semibold">
              Sell
            </button>

            <button className="font-semibold">
              My Tickets
            </button>

            <button className="font-semibold">
              Sign In
            </button>

            <button className="w-12 h-12 rounded-full bg-lime-700 text-white flex items-center justify-center">
              <User size={20} />
            </button>
          </div>

          {/* Mobile Button */}

          <button
            onClick={() =>
              setMobileOpen(
                !mobileOpen
              )
            }
            className="lg:hidden"
          >
            {mobileOpen ? (
              <X size={28} />
            ) : (
              <Menu size={28} />
            )}
          </button>
        </div>

        {/* Mobile Match Info */}

        <div className="sm:hidden pb-4">
          <h1 className="font-bold text-lg leading-tight">
            Brazil vs Morocco -
            World Cup
          </h1>

          <p className="text-sm text-gray-600">
            Sat · Jun 13 · 6:00 PM
          </p>

          <p className="text-sm text-gray-700">
            MetLife Stadium
          </p>
        </div>
      </div>

      {/* Mobile Drawer */}

      {mobileOpen && (
        <div className="lg:hidden border-t bg-white">
          <div className="p-4 space-y-4">
            <div className="flex items-center gap-3 border rounded-xl px-4 py-3">
              <Search size={18} />

              <input
                type="text"
                placeholder="Search..."
                className="flex-1 outline-none"
              />
            </div>

            <button className="block font-medium">
              Sell
            </button>

            <button className="block font-medium">
              My Tickets
            </button>

            <button className="block font-medium">
              Sign In
            </button>

            <div className="flex gap-3">
              <button className="w-11 h-11 rounded-full border flex items-center justify-center">
                <Heart size={18} />
              </button>

              <button className="w-11 h-11 rounded-full border flex items-center justify-center">
                <Share2 size={18} />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
import { useEffect, useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Bike,
  Wrench,
  Users,
  Star,
  ShieldCheck,
  RefreshCw,
  Percent,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

// Brand logos for the hero area
const brands = [
  { name: "TVS", logo: "/brands/tvs.png" },
  { name: "Royal Enfield", logo: "/brands/re.png" },
  { name: "Honda", logo: "/brands/honda.png" },
  { name: "KTM", logo: "/brands/ktm.png" },
  { name: "Hero", logo: "/brands/hero.png" },
  { name: "Bajaj", logo: "/brands/bajaj.png" },
];

// Reusable primary button styles for consistent CTAs
const primaryButton =
  "inline-flex items-center justify-center rounded-xl bg-blue-600 text-white font-bold shadow-sm hover:bg-blue-700 active:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none transition-colors px-6 py-3 text-lg md:px-7 md:py-3.5 md:text-xl";

// Secondary button (less emphasis than primary)
const secondaryButton =
  "inline-flex items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-blue-700 font-semibold shadow-xs hover:bg-blue-100 active:bg-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 transition-colors px-5 py-2.5 text-base";

const Home = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [city, setCity] = useState("Select city");

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Top Bar */}
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          {/* Brand + City */}
          <div className="flex items-center gap-6">
            <span className="text-3xl font-extrabold tracking-wide text-blue-700">
              BikeBase
            </span>
            <label className="sr-only" htmlFor="city-select">Select city</label>
            <select
              id="city-select"
              className="bg-blue-50 text-blue-700 px-4 py-2.5 rounded-xl border border-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            >
              <option>Select city</option>
              <option>Ooty</option>
              <option>Coimbatore</option>
              <option>Chennai</option>
            </select>
          </div>

          {/* Search */}
          <div className="flex items-center gap-3">
            <label className="sr-only" htmlFor="model-search">Search by model</label>
            <input
              id="model-search"
              type="text"
              placeholder="Search by model (e.g., R15, Duke)"
              className="px-4 py-2.5 rounded-xl bg-slate-50 text-slate-900 border border-slate-300 w-72 md:w-96 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            />
            <Button className={primaryButton} aria-label="Search bikes">
              <span className="mr-2">🔍</span>
              <span>Search</span>
            </Button>
          </div>

          {/* Nav + Account */}
          <div className="flex items-center gap-6">
            <nav className="hidden md:flex gap-6 text-slate-700 font-semibold text-base">
              <a
                href="#buy"
                className="rounded-lg px-2 py-1 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                Buy
              </a>
              <a
                href="#sell"
                className="rounded-lg px-2 py-1 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                Sell
              </a>
              <a
                href="#service"
                className="rounded-lg px-2 py-1 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                Service
              </a>
              <a
                href="#wishlist"
                className="rounded-lg px-2 py-1 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                Wishlist
              </a>
            </nav>
            <Button className={secondaryButton} aria-label="Account menu">
              <span className="mr-2">👤</span> Account
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-6 md:px-8 space-y-16 md:space-y-24 py-10 md:py-14">
        {/* Hero Section */}
        <section className="rounded-2xl bg-white shadow-lg ring-1 ring-slate-200 px-8 md:px-12 py-10 md:py-14">
          <div className="flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="flex-1 pr-0 md:pr-10">
              <h1 className="text-5xl md:text-6xl font-extrabold mb-4 text-slate-900">
                Good as New
              </h1>
              <p className="text-xl md:text-2xl mb-10 text-slate-700">
                Two-wheelers that look, feel, and ride like new.
              </p>

              <div className="flex gap-8 md:gap-10 mb-10">
                <div className="flex flex-col items-center">
                  <Star aria-hidden className="h-10 w-10 text-blue-600" />
                  <span className="mt-2 text-center font-semibold text-slate-800">
                    100%
                    <br />
                    Refurbished
                  </span>
                </div>
                <div className="flex flex-col items-center">
                  <ShieldCheck aria-hidden className="h-10 w-10 text-blue-600" />
                  <span className="mt-2 text-center font-semibold text-slate-800">
                    1 Year
                    <br />
                    Warranty
                  </span>
                </div>
                <div className="flex flex-col items-center">
                  <RefreshCw aria-hidden className="h-10 w-10 text-blue-600" />
                  <span className="mt-2 text-center font-semibold text-slate-800">
                    3 Free
                    <br />
                    Services
                  </span>
                </div>
                <div className="flex flex-col items-center">
                  <Percent aria-hidden className="h-10 w-10 text-blue-600" />
                  <span className="mt-2 text-center font-semibold text-slate-800">
                    Up to 85%
                    <br />
                    Financing
                  </span>
                </div>
              </div>

              <div className="bg-blue-50 rounded-2xl p-6 md:p-8 shadow-sm ring-1 ring-blue-100 w-full md:w-[380px]">
                <div className="flex gap-4 md:gap-6 mb-6">
                  {brands.map((brand) => (
                    <img
                      key={brand.name}
                      src={brand.logo}
                      alt={brand.name}
                      className="h-10 w-10 md:h-12 md:w-12 rounded-full border border-blue-200 bg-white object-contain"
                    />
                  ))}
                </div>
                <Button
                  className={primaryButton + " w-full"}
                  onClick={() => navigate("/models")}
                  aria-label="Browse all models"
                >
                  All Models →
                </Button>
              </div>
            </div>

            <div className="flex-1 flex justify-center md:justify-end">
              <img
                src="/images/bike-hero.png"
                alt="Sport bike hero"
                className="w-[440px] md:w-[520px] h-auto object-contain rounded-xl shadow-md"
              />
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="border-t border-slate-200" />

        {/* Action Cards Section */}
        <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          <Card className="bg-white rounded-2xl shadow-lg ring-1 ring-slate-200 p-6 md:p-8 flex flex-col items-center">
            <CardHeader className="items-center text-center">
              <Bike aria-hidden className="h-12 w-12 text-blue-600 mb-3" />
              <CardTitle className="text-2xl md:text-3xl font-bold text-slate-900">
                Buy Now
              </CardTitle>
            </CardHeader>
            <CardContent className="w-full">
              <p className="mb-6 text-slate-700 text-center">
                Explore premium bikes and make your purchase.
              </p>
              <Button
                className={primaryButton + " w-full"}
                onClick={() => navigate("/buy")}
                aria-label="Buy a bike now"
              >
                Buy Now
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white rounded-2xl shadow-lg ring-1 ring-slate-200 p-6 md:p-8 flex flex-col items-center">
            <CardHeader className="items-center text-center">
              <Wrench aria-hidden className="h-12 w-12 text-blue-600 mb-3" />
              <CardTitle className="text-2xl md:text-3xl font-bold text-slate-900">
                Service
              </CardTitle>
            </CardHeader>
            <CardContent className="w-full">
              <p className="mb-6 text-slate-700 text-center">
                Book maintenance or emergency service.
              </p>
              <Button
                className={primaryButton + " w-full"}
                onClick={() => navigate("/service")}
                aria-label="Book a service appointment"
              >
                Book Service
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white rounded-2xl shadow-lg ring-1 ring-slate-200 p-6 md:p-8 flex flex-col items-center">
            <CardHeader className="items-center text-center">
              <Users aria-hidden className="h-12 w-12 text-blue-600 mb-3" />
              <CardTitle className="text-2xl md:text-3xl font-bold text-slate-900">
                Community
              </CardTitle>
            </CardHeader>
            <CardContent className="w-full">
              <p className="mb-6 text-slate-700 text-center">
                Connect with other bike enthusiasts.
              </p>
              <Button
                className={primaryButton + " w-full"}
                onClick={() => navigate("/community")}
                aria-label="View community details"
              >
                View Details
              </Button>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
};

export default Home;
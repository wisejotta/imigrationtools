import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FlightCard from "@/components/FlightCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, SlidersHorizontal } from "lucide-react";

const allFlights = [
  {
    id: "1",
    from: "New York",
    fromCode: "JFK",
    to: "London",
    toCode: "LHR",
    date: "Dec 15, 2024",
    availableSuitcases: 2,
    acceptsParcels: true,
    price: 45,
    travelerName: "Sarah M.",
    travelerRating: 4.9,
    pickupOptions: ["Airport", "Home Delivery"],
  },
  {
    id: "2",
    from: "Paris",
    fromCode: "CDG",
    to: "Dubai",
    toCode: "DXB",
    date: "Dec 18, 2024",
    availableSuitcases: 1,
    acceptsParcels: true,
    price: 60,
    travelerName: "Ahmed K.",
    travelerRating: 4.8,
    pickupOptions: ["Airport"],
  },
  {
    id: "3",
    from: "Los Angeles",
    fromCode: "LAX",
    to: "Tokyo",
    toCode: "NRT",
    date: "Dec 20, 2024",
    availableSuitcases: 2,
    acceptsParcels: false,
    price: 80,
    travelerName: "Yuki T.",
    travelerRating: 5.0,
    pickupOptions: ["Airport", "Home Pickup"],
  },
  {
    id: "4",
    from: "Miami",
    fromCode: "MIA",
    to: "São Paulo",
    toCode: "GRU",
    date: "Dec 22, 2024",
    availableSuitcases: 1,
    acceptsParcels: true,
    price: 55,
    travelerName: "Carlos R.",
    travelerRating: 4.7,
    pickupOptions: ["Airport", "Home Delivery"],
  },
  {
    id: "5",
    from: "Berlin",
    fromCode: "BER",
    to: "Istanbul",
    toCode: "IST",
    date: "Dec 25, 2024",
    availableSuitcases: 2,
    acceptsParcels: true,
    price: 40,
    travelerName: "Elif S.",
    travelerRating: 4.9,
    pickupOptions: ["Airport"],
  },
  {
    id: "6",
    from: "Sydney",
    fromCode: "SYD",
    to: "Singapore",
    toCode: "SIN",
    date: "Dec 28, 2024",
    availableSuitcases: 1,
    acceptsParcels: true,
    price: 70,
    travelerName: "James W.",
    travelerRating: 4.6,
    pickupOptions: ["Airport", "Home Pickup", "Home Delivery"],
  },
];

const Flights = () => {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Browse Available Flights</h1>
            <p className="text-muted-foreground">Find trusted travelers to carry your packages worldwide</p>
          </div>

          {/* Filters */}
          <div className="bg-card rounded-2xl p-6 shadow-soft mb-8">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input 
                  placeholder="Search by destination..." 
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Select>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Suitcases" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">Any amount</SelectItem>
                  <SelectItem value="1">1 suitcase</SelectItem>
                  <SelectItem value="2">2 suitcases</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Pickup Option" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">Any option</SelectItem>
                  <SelectItem value="airport">Airport only</SelectItem>
                  <SelectItem value="home">Home pickup/delivery</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline">
                <SlidersHorizontal className="w-4 h-4 mr-2" />
                More Filters
              </Button>
            </div>
          </div>

          {/* Results */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allFlights.map((flight) => (
              <FlightCard key={flight.id} {...flight} />
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
};

export default Flights;

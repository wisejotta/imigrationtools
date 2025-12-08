import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import FlightCard from "./FlightCard";

const sampleFlights = [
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
];

const FeaturedFlights = () => {
  return (
    <section className="py-24 bg-muted">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Available Flights
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl">
              Browse upcoming flights with available luggage space. Book trusted travelers to carry your parcels.
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link to="/flights">
              View All Flights
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sampleFlights.map((flight) => (
            <FlightCard key={flight.id} {...flight} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedFlights;

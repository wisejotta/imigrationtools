// Curated database of real airports and airlines for accurate dummy bookings

export interface Airport {
  code: string;
  name: string;
  city: string;
  country: string;
}

export interface Airline {
  code: string;
  name: string;
  country: string;
}

export const airports: Airport[] = [
  // Africa
  { code: "LOS", name: "Murtala Muhammed International Airport", city: "Lagos", country: "Nigeria" },
  { code: "ABV", name: "Nnamdi Azikiwe International Airport", city: "Abuja", country: "Nigeria" },
  { code: "PHC", name: "Port Harcourt International Airport", city: "Port Harcourt", country: "Nigeria" },
  { code: "KAN", name: "Mallam Aminu Kano International Airport", city: "Kano", country: "Nigeria" },
  { code: "ACC", name: "Kotoka International Airport", city: "Accra", country: "Ghana" },
  { code: "NBO", name: "Jomo Kenyatta International Airport", city: "Nairobi", country: "Kenya" },
  { code: "JNB", name: "O.R. Tambo International Airport", city: "Johannesburg", country: "South Africa" },
  { code: "CPT", name: "Cape Town International Airport", city: "Cape Town", country: "South Africa" },
  { code: "ADD", name: "Bole International Airport", city: "Addis Ababa", country: "Ethiopia" },
  { code: "CAI", name: "Cairo International Airport", city: "Cairo", country: "Egypt" },
  { code: "CMN", name: "Mohammed V International Airport", city: "Casablanca", country: "Morocco" },
  { code: "ALG", name: "Houari Boumediene Airport", city: "Algiers", country: "Algeria" },
  { code: "TUN", name: "Tunis-Carthage International Airport", city: "Tunis", country: "Tunisia" },
  { code: "DAR", name: "Julius Nyerere International Airport", city: "Dar es Salaam", country: "Tanzania" },
  { code: "EBB", name: "Entebbe International Airport", city: "Entebbe", country: "Uganda" },

  // Europe
  { code: "LHR", name: "Heathrow Airport", city: "London", country: "United Kingdom" },
  { code: "LGW", name: "Gatwick Airport", city: "London", country: "United Kingdom" },
  { code: "STN", name: "Stansted Airport", city: "London", country: "United Kingdom" },
  { code: "MAN", name: "Manchester Airport", city: "Manchester", country: "United Kingdom" },
  { code: "CDG", name: "Charles de Gaulle Airport", city: "Paris", country: "France" },
  { code: "ORY", name: "Orly Airport", city: "Paris", country: "France" },
  { code: "FRA", name: "Frankfurt Airport", city: "Frankfurt", country: "Germany" },
  { code: "MUC", name: "Munich Airport", city: "Munich", country: "Germany" },
  { code: "AMS", name: "Amsterdam Schiphol Airport", city: "Amsterdam", country: "Netherlands" },
  { code: "MAD", name: "Adolfo Suárez Madrid-Barajas Airport", city: "Madrid", country: "Spain" },
  { code: "BCN", name: "Barcelona-El Prat Airport", city: "Barcelona", country: "Spain" },
  { code: "FCO", name: "Leonardo da Vinci–Fiumicino Airport", city: "Rome", country: "Italy" },
  { code: "MXP", name: "Milan Malpensa Airport", city: "Milan", country: "Italy" },
  { code: "ZRH", name: "Zurich Airport", city: "Zurich", country: "Switzerland" },
  { code: "VIE", name: "Vienna International Airport", city: "Vienna", country: "Austria" },
  { code: "BRU", name: "Brussels Airport", city: "Brussels", country: "Belgium" },
  { code: "LIS", name: "Lisbon Portela Airport", city: "Lisbon", country: "Portugal" },
  { code: "ATH", name: "Athens International Airport", city: "Athens", country: "Greece" },
  { code: "IST", name: "Istanbul Airport", city: "Istanbul", country: "Turkey" },
  { code: "SAW", name: "Sabiha Gökçen International Airport", city: "Istanbul", country: "Turkey" },
  { code: "CPH", name: "Copenhagen Airport", city: "Copenhagen", country: "Denmark" },
  { code: "OSL", name: "Oslo Gardermoen Airport", city: "Oslo", country: "Norway" },
  { code: "ARN", name: "Stockholm Arlanda Airport", city: "Stockholm", country: "Sweden" },
  { code: "HEL", name: "Helsinki-Vantaa Airport", city: "Helsinki", country: "Finland" },
  { code: "WAW", name: "Warsaw Chopin Airport", city: "Warsaw", country: "Poland" },
  { code: "PRG", name: "Václav Havel Airport", city: "Prague", country: "Czech Republic" },
  { code: "BUD", name: "Budapest Ferenc Liszt Airport", city: "Budapest", country: "Hungary" },
  { code: "DUB", name: "Dublin Airport", city: "Dublin", country: "Ireland" },
  { code: "EDI", name: "Edinburgh Airport", city: "Edinburgh", country: "United Kingdom" },

  // Middle East
  { code: "DXB", name: "Dubai International Airport", city: "Dubai", country: "UAE" },
  { code: "AUH", name: "Abu Dhabi International Airport", city: "Abu Dhabi", country: "UAE" },
  { code: "DOH", name: "Hamad International Airport", city: "Doha", country: "Qatar" },
  { code: "JED", name: "King Abdulaziz International Airport", city: "Jeddah", country: "Saudi Arabia" },
  { code: "RUH", name: "King Khalid International Airport", city: "Riyadh", country: "Saudi Arabia" },
  { code: "KWI", name: "Kuwait International Airport", city: "Kuwait City", country: "Kuwait" },
  { code: "BAH", name: "Bahrain International Airport", city: "Manama", country: "Bahrain" },
  { code: "MCT", name: "Muscat International Airport", city: "Muscat", country: "Oman" },
  { code: "AMM", name: "Queen Alia International Airport", city: "Amman", country: "Jordan" },
  { code: "TLV", name: "Ben Gurion Airport", city: "Tel Aviv", country: "Israel" },

  // Asia
  { code: "SIN", name: "Singapore Changi Airport", city: "Singapore", country: "Singapore" },
  { code: "HKG", name: "Hong Kong International Airport", city: "Hong Kong", country: "Hong Kong" },
  { code: "BKK", name: "Suvarnabhumi Airport", city: "Bangkok", country: "Thailand" },
  { code: "KUL", name: "Kuala Lumpur International Airport", city: "Kuala Lumpur", country: "Malaysia" },
  { code: "CGK", name: "Soekarno-Hatta International Airport", city: "Jakarta", country: "Indonesia" },
  { code: "MNL", name: "Ninoy Aquino International Airport", city: "Manila", country: "Philippines" },
  { code: "ICN", name: "Incheon International Airport", city: "Seoul", country: "South Korea" },
  { code: "NRT", name: "Narita International Airport", city: "Tokyo", country: "Japan" },
  { code: "HND", name: "Haneda Airport", city: "Tokyo", country: "Japan" },
  { code: "PEK", name: "Beijing Capital International Airport", city: "Beijing", country: "China" },
  { code: "PVG", name: "Shanghai Pudong International Airport", city: "Shanghai", country: "China" },
  { code: "DEL", name: "Indira Gandhi International Airport", city: "New Delhi", country: "India" },
  { code: "BOM", name: "Chhatrapati Shivaji Maharaj Airport", city: "Mumbai", country: "India" },
  { code: "BLR", name: "Kempegowda International Airport", city: "Bangalore", country: "India" },
  { code: "MAA", name: "Chennai International Airport", city: "Chennai", country: "India" },
  { code: "CCU", name: "Netaji Subhas Chandra Bose Airport", city: "Kolkata", country: "India" },
  { code: "CMB", name: "Bandaranaike International Airport", city: "Colombo", country: "Sri Lanka" },
  { code: "DAC", name: "Hazrat Shahjalal International Airport", city: "Dhaka", country: "Bangladesh" },
  { code: "KTM", name: "Tribhuvan International Airport", city: "Kathmandu", country: "Nepal" },
  { code: "SGN", name: "Tan Son Nhat International Airport", city: "Ho Chi Minh City", country: "Vietnam" },
  { code: "HAN", name: "Noi Bai International Airport", city: "Hanoi", country: "Vietnam" },

  // North America
  { code: "JFK", name: "John F. Kennedy International Airport", city: "New York", country: "USA" },
  { code: "EWR", name: "Newark Liberty International Airport", city: "Newark", country: "USA" },
  { code: "LGA", name: "LaGuardia Airport", city: "New York", country: "USA" },
  { code: "LAX", name: "Los Angeles International Airport", city: "Los Angeles", country: "USA" },
  { code: "ORD", name: "O'Hare International Airport", city: "Chicago", country: "USA" },
  { code: "ATL", name: "Hartsfield-Jackson Atlanta Airport", city: "Atlanta", country: "USA" },
  { code: "DFW", name: "Dallas/Fort Worth International Airport", city: "Dallas", country: "USA" },
  { code: "MIA", name: "Miami International Airport", city: "Miami", country: "USA" },
  { code: "SFO", name: "San Francisco International Airport", city: "San Francisco", country: "USA" },
  { code: "SEA", name: "Seattle-Tacoma International Airport", city: "Seattle", country: "USA" },
  { code: "BOS", name: "Boston Logan International Airport", city: "Boston", country: "USA" },
  { code: "IAD", name: "Washington Dulles International Airport", city: "Washington D.C.", country: "USA" },
  { code: "DEN", name: "Denver International Airport", city: "Denver", country: "USA" },
  { code: "PHX", name: "Phoenix Sky Harbor International Airport", city: "Phoenix", country: "USA" },
  { code: "IAH", name: "George Bush Intercontinental Airport", city: "Houston", country: "USA" },
  { code: "YYZ", name: "Toronto Pearson International Airport", city: "Toronto", country: "Canada" },
  { code: "YVR", name: "Vancouver International Airport", city: "Vancouver", country: "Canada" },
  { code: "YUL", name: "Montréal-Trudeau International Airport", city: "Montreal", country: "Canada" },
  { code: "MEX", name: "Mexico City International Airport", city: "Mexico City", country: "Mexico" },
  { code: "CUN", name: "Cancún International Airport", city: "Cancún", country: "Mexico" },

  // South America
  { code: "GRU", name: "São Paulo/Guarulhos International Airport", city: "São Paulo", country: "Brazil" },
  { code: "GIG", name: "Rio de Janeiro–Galeão International Airport", city: "Rio de Janeiro", country: "Brazil" },
  { code: "EZE", name: "Ministro Pistarini International Airport", city: "Buenos Aires", country: "Argentina" },
  { code: "SCL", name: "Comodoro Arturo Merino Benítez Airport", city: "Santiago", country: "Chile" },
  { code: "BOG", name: "El Dorado International Airport", city: "Bogotá", country: "Colombia" },
  { code: "LIM", name: "Jorge Chávez International Airport", city: "Lima", country: "Peru" },

  // Australia & Oceania
  { code: "SYD", name: "Sydney Kingsford Smith Airport", city: "Sydney", country: "Australia" },
  { code: "MEL", name: "Melbourne Airport", city: "Melbourne", country: "Australia" },
  { code: "BNE", name: "Brisbane Airport", city: "Brisbane", country: "Australia" },
  { code: "PER", name: "Perth Airport", city: "Perth", country: "Australia" },
  { code: "AKL", name: "Auckland Airport", city: "Auckland", country: "New Zealand" },
];

export const airlines: Airline[] = [
  // African Airlines
  { code: "ET", name: "Ethiopian Airlines", country: "Ethiopia" },
  { code: "KQ", name: "Kenya Airways", country: "Kenya" },
  { code: "SA", name: "South African Airways", country: "South Africa" },
  { code: "MS", name: "EgyptAir", country: "Egypt" },
  { code: "AT", name: "Royal Air Maroc", country: "Morocco" },
  { code: "W3", name: "Arik Air", country: "Nigeria" },
  { code: "P4", name: "Air Peace", country: "Nigeria" },
  { code: "5Z", name: "Green Africa Airways", country: "Nigeria" },
  { code: "AW", name: "Africa World Airlines", country: "Ghana" },

  // European Airlines
  { code: "BA", name: "British Airways", country: "United Kingdom" },
  { code: "VS", name: "Virgin Atlantic", country: "United Kingdom" },
  { code: "AF", name: "Air France", country: "France" },
  { code: "LH", name: "Lufthansa", country: "Germany" },
  { code: "KL", name: "KLM Royal Dutch Airlines", country: "Netherlands" },
  { code: "IB", name: "Iberia", country: "Spain" },
  { code: "AZ", name: "ITA Airways", country: "Italy" },
  { code: "LX", name: "Swiss International Air Lines", country: "Switzerland" },
  { code: "OS", name: "Austrian Airlines", country: "Austria" },
  { code: "SN", name: "Brussels Airlines", country: "Belgium" },
  { code: "TP", name: "TAP Air Portugal", country: "Portugal" },
  { code: "SK", name: "Scandinavian Airlines", country: "Denmark/Norway/Sweden" },
  { code: "AY", name: "Finnair", country: "Finland" },
  { code: "TK", name: "Turkish Airlines", country: "Turkey" },
  { code: "A3", name: "Aegean Airlines", country: "Greece" },
  { code: "LO", name: "LOT Polish Airlines", country: "Poland" },
  { code: "OK", name: "Czech Airlines", country: "Czech Republic" },
  { code: "EI", name: "Aer Lingus", country: "Ireland" },
  { code: "FR", name: "Ryanair", country: "Ireland" },
  { code: "U2", name: "easyJet", country: "United Kingdom" },
  { code: "W6", name: "Wizz Air", country: "Hungary" },
  { code: "VY", name: "Vueling", country: "Spain" },

  // Middle Eastern Airlines
  { code: "EK", name: "Emirates", country: "UAE" },
  { code: "EY", name: "Etihad Airways", country: "UAE" },
  { code: "QR", name: "Qatar Airways", country: "Qatar" },
  { code: "SV", name: "Saudia", country: "Saudi Arabia" },
  { code: "GF", name: "Gulf Air", country: "Bahrain" },
  { code: "WY", name: "Oman Air", country: "Oman" },
  { code: "RJ", name: "Royal Jordanian", country: "Jordan" },
  { code: "LY", name: "El Al Israel Airlines", country: "Israel" },
  { code: "KU", name: "Kuwait Airways", country: "Kuwait" },

  // Asian Airlines
  { code: "SQ", name: "Singapore Airlines", country: "Singapore" },
  { code: "CX", name: "Cathay Pacific", country: "Hong Kong" },
  { code: "TG", name: "Thai Airways", country: "Thailand" },
  { code: "MH", name: "Malaysia Airlines", country: "Malaysia" },
  { code: "AK", name: "AirAsia", country: "Malaysia" },
  { code: "GA", name: "Garuda Indonesia", country: "Indonesia" },
  { code: "PR", name: "Philippine Airlines", country: "Philippines" },
  { code: "OZ", name: "Asiana Airlines", country: "South Korea" },
  { code: "KE", name: "Korean Air", country: "South Korea" },
  { code: "JL", name: "Japan Airlines", country: "Japan" },
  { code: "NH", name: "All Nippon Airways", country: "Japan" },
  { code: "CA", name: "Air China", country: "China" },
  { code: "CZ", name: "China Southern Airlines", country: "China" },
  { code: "MU", name: "China Eastern Airlines", country: "China" },
  { code: "AI", name: "Air India", country: "India" },
  { code: "6E", name: "IndiGo", country: "India" },
  { code: "UL", name: "SriLankan Airlines", country: "Sri Lanka" },
  { code: "BG", name: "Biman Bangladesh Airlines", country: "Bangladesh" },
  { code: "VN", name: "Vietnam Airlines", country: "Vietnam" },
  { code: "VJ", name: "VietJet Air", country: "Vietnam" },

  // North American Airlines
  { code: "AA", name: "American Airlines", country: "USA" },
  { code: "DL", name: "Delta Air Lines", country: "USA" },
  { code: "UA", name: "United Airlines", country: "USA" },
  { code: "WN", name: "Southwest Airlines", country: "USA" },
  { code: "B6", name: "JetBlue Airways", country: "USA" },
  { code: "AS", name: "Alaska Airlines", country: "USA" },
  { code: "AC", name: "Air Canada", country: "Canada" },
  { code: "WS", name: "WestJet", country: "Canada" },
  { code: "AM", name: "Aeroméxico", country: "Mexico" },

  // South American Airlines
  { code: "LA", name: "LATAM Airlines", country: "Chile/Brazil" },
  { code: "AV", name: "Avianca", country: "Colombia" },
  { code: "G3", name: "Gol Transportes Aéreos", country: "Brazil" },
  { code: "AR", name: "Aerolíneas Argentinas", country: "Argentina" },
  { code: "CM", name: "Copa Airlines", country: "Panama" },

  // Australian Airlines
  { code: "QF", name: "Qantas", country: "Australia" },
  { code: "VA", name: "Virgin Australia", country: "Australia" },
  { code: "JQ", name: "Jetstar", country: "Australia" },
  { code: "NZ", name: "Air New Zealand", country: "New Zealand" },
];

// Popular transit hubs with their full airport info
export const popularTransitHubs: Airport[] = [
  airports.find(a => a.code === "DXB")!,
  airports.find(a => a.code === "IST")!,
  airports.find(a => a.code === "DOH")!,
  airports.find(a => a.code === "AMS")!,
  airports.find(a => a.code === "FRA")!,
  airports.find(a => a.code === "LHR")!,
  airports.find(a => a.code === "CDG")!,
  airports.find(a => a.code === "ADD")!,
  airports.find(a => a.code === "SIN")!,
  airports.find(a => a.code === "JFK")!,
];

// Search functions
export const searchAirports = (query: string): Airport[] => {
  const lowerQuery = query.toLowerCase();
  return airports.filter(
    airport =>
      airport.code.toLowerCase().includes(lowerQuery) ||
      airport.name.toLowerCase().includes(lowerQuery) ||
      airport.city.toLowerCase().includes(lowerQuery) ||
      airport.country.toLowerCase().includes(lowerQuery)
  ).slice(0, 10);
};

export const searchAirlines = (query: string): Airline[] => {
  const lowerQuery = query.toLowerCase();
  return airlines.filter(
    airline =>
      airline.code.toLowerCase().includes(lowerQuery) ||
      airline.name.toLowerCase().includes(lowerQuery) ||
      airline.country.toLowerCase().includes(lowerQuery)
  ).slice(0, 10);
};

export const getAirportByCode = (code: string): Airport | undefined => {
  return airports.find(a => a.code.toUpperCase() === code.toUpperCase());
};

export const getAirlineByCode = (code: string): Airline | undefined => {
  return airlines.find(a => a.code.toUpperCase() === code.toUpperCase());
};

export const getAirlineByName = (name: string): Airline | undefined => {
  const lowerName = name.toLowerCase();
  return airlines.find(a => a.name.toLowerCase().includes(lowerName));
};

// Generate realistic flight number
export const generateFlightNumber = (airlineCode: string): string => {
  const number = Math.floor(Math.random() * 9000) + 100;
  return `${airlineCode}${number}`;
};

// Generate realistic departure time
export const generateDepartureTime = (): string => {
  const hour = Math.floor(Math.random() * 24);
  const minute = Math.floor(Math.random() * 12) * 5;
  return `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
};

// Estimate flight duration (simplified)
export const estimateFlightDuration = (fromCode: string, toCode: string): string => {
  // This is a simplified estimation - in reality you'd need a proper distance calculation
  const shortHaul = ["LOS", "ABV", "ACC", "KAN", "PHC"];
  const mediumHaul = ["CAI", "JNB", "NBO", "ADD", "CMN"];
  const longHaul = ["LHR", "CDG", "FRA", "AMS", "JFK", "LAX", "DXB", "DOH", "IST"];
  
  const from = fromCode.toUpperCase();
  const to = toCode.toUpperCase();
  
  if (shortHaul.includes(from) && shortHaul.includes(to)) {
    return `${Math.floor(Math.random() * 2) + 1}h ${Math.floor(Math.random() * 60)}m`;
  } else if ((shortHaul.includes(from) && mediumHaul.includes(to)) || (mediumHaul.includes(from) && shortHaul.includes(to))) {
    return `${Math.floor(Math.random() * 3) + 3}h ${Math.floor(Math.random() * 60)}m`;
  } else {
    return `${Math.floor(Math.random() * 6) + 6}h ${Math.floor(Math.random() * 60)}m`;
  }
};

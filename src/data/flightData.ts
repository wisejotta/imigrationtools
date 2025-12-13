// Curated database of real airports and airlines for accurate dummy bookings

export interface Airport {
  code: string;
  name: string;
  city: string;
  country: string;
  region: 'africa' | 'europe' | 'middle-east' | 'asia' | 'north-america' | 'south-america' | 'oceania';
}

export interface Airline {
  code: string;
  name: string;
  country: string;
  hubs: string[]; // Airport codes where this airline operates as hub
}

export interface RouteInfo {
  airlines: string[]; // Airline codes that fly this route
  minDuration: number; // in minutes
  maxDuration: number;
  direct: boolean;
}

export const airports: Airport[] = [
  // Africa
  { code: "LOS", name: "Murtala Muhammed International Airport", city: "Lagos", country: "Nigeria", region: "africa" },
  { code: "ABV", name: "Nnamdi Azikiwe International Airport", city: "Abuja", country: "Nigeria", region: "africa" },
  { code: "PHC", name: "Port Harcourt International Airport", city: "Port Harcourt", country: "Nigeria", region: "africa" },
  { code: "KAN", name: "Mallam Aminu Kano International Airport", city: "Kano", country: "Nigeria", region: "africa" },
  { code: "ACC", name: "Kotoka International Airport", city: "Accra", country: "Ghana", region: "africa" },
  { code: "NBO", name: "Jomo Kenyatta International Airport", city: "Nairobi", country: "Kenya", region: "africa" },
  { code: "JNB", name: "O.R. Tambo International Airport", city: "Johannesburg", country: "South Africa", region: "africa" },
  { code: "CPT", name: "Cape Town International Airport", city: "Cape Town", country: "South Africa", region: "africa" },
  { code: "ADD", name: "Bole International Airport", city: "Addis Ababa", country: "Ethiopia", region: "africa" },
  { code: "CAI", name: "Cairo International Airport", city: "Cairo", country: "Egypt", region: "africa" },
  { code: "CMN", name: "Mohammed V International Airport", city: "Casablanca", country: "Morocco", region: "africa" },
  { code: "ALG", name: "Houari Boumediene Airport", city: "Algiers", country: "Algeria", region: "africa" },
  { code: "TUN", name: "Tunis-Carthage International Airport", city: "Tunis", country: "Tunisia", region: "africa" },
  { code: "DAR", name: "Julius Nyerere International Airport", city: "Dar es Salaam", country: "Tanzania", region: "africa" },
  { code: "EBB", name: "Entebbe International Airport", city: "Entebbe", country: "Uganda", region: "africa" },

  // Europe
  { code: "LHR", name: "Heathrow Airport", city: "London", country: "United Kingdom", region: "europe" },
  { code: "LGW", name: "Gatwick Airport", city: "London", country: "United Kingdom", region: "europe" },
  { code: "STN", name: "Stansted Airport", city: "London", country: "United Kingdom", region: "europe" },
  { code: "MAN", name: "Manchester Airport", city: "Manchester", country: "United Kingdom", region: "europe" },
  { code: "CDG", name: "Charles de Gaulle Airport", city: "Paris", country: "France", region: "europe" },
  { code: "ORY", name: "Orly Airport", city: "Paris", country: "France", region: "europe" },
  { code: "FRA", name: "Frankfurt Airport", city: "Frankfurt", country: "Germany", region: "europe" },
  { code: "MUC", name: "Munich Airport", city: "Munich", country: "Germany", region: "europe" },
  { code: "AMS", name: "Amsterdam Schiphol Airport", city: "Amsterdam", country: "Netherlands", region: "europe" },
  { code: "MAD", name: "Adolfo Suárez Madrid-Barajas Airport", city: "Madrid", country: "Spain", region: "europe" },
  { code: "BCN", name: "Barcelona-El Prat Airport", city: "Barcelona", country: "Spain", region: "europe" },
  { code: "FCO", name: "Leonardo da Vinci–Fiumicino Airport", city: "Rome", country: "Italy", region: "europe" },
  { code: "MXP", name: "Milan Malpensa Airport", city: "Milan", country: "Italy", region: "europe" },
  { code: "ZRH", name: "Zurich Airport", city: "Zurich", country: "Switzerland", region: "europe" },
  { code: "VIE", name: "Vienna International Airport", city: "Vienna", country: "Austria", region: "europe" },
  { code: "BRU", name: "Brussels Airport", city: "Brussels", country: "Belgium", region: "europe" },
  { code: "LIS", name: "Lisbon Portela Airport", city: "Lisbon", country: "Portugal", region: "europe" },
  { code: "ATH", name: "Athens International Airport", city: "Athens", country: "Greece", region: "europe" },
  { code: "IST", name: "Istanbul Airport", city: "Istanbul", country: "Turkey", region: "europe" },
  { code: "SAW", name: "Sabiha Gökçen International Airport", city: "Istanbul", country: "Turkey", region: "europe" },
  { code: "CPH", name: "Copenhagen Airport", city: "Copenhagen", country: "Denmark", region: "europe" },
  { code: "OSL", name: "Oslo Gardermoen Airport", city: "Oslo", country: "Norway", region: "europe" },
  { code: "ARN", name: "Stockholm Arlanda Airport", city: "Stockholm", country: "Sweden", region: "europe" },
  { code: "HEL", name: "Helsinki-Vantaa Airport", city: "Helsinki", country: "Finland", region: "europe" },
  { code: "WAW", name: "Warsaw Chopin Airport", city: "Warsaw", country: "Poland", region: "europe" },
  { code: "PRG", name: "Václav Havel Airport", city: "Prague", country: "Czech Republic", region: "europe" },
  { code: "BUD", name: "Budapest Ferenc Liszt Airport", city: "Budapest", country: "Hungary", region: "europe" },
  { code: "DUB", name: "Dublin Airport", city: "Dublin", country: "Ireland", region: "europe" },
  { code: "EDI", name: "Edinburgh Airport", city: "Edinburgh", country: "United Kingdom", region: "europe" },

  // Middle East
  { code: "DXB", name: "Dubai International Airport", city: "Dubai", country: "UAE", region: "middle-east" },
  { code: "AUH", name: "Abu Dhabi International Airport", city: "Abu Dhabi", country: "UAE", region: "middle-east" },
  { code: "DOH", name: "Hamad International Airport", city: "Doha", country: "Qatar", region: "middle-east" },
  { code: "JED", name: "King Abdulaziz International Airport", city: "Jeddah", country: "Saudi Arabia", region: "middle-east" },
  { code: "RUH", name: "King Khalid International Airport", city: "Riyadh", country: "Saudi Arabia", region: "middle-east" },
  { code: "KWI", name: "Kuwait International Airport", city: "Kuwait City", country: "Kuwait", region: "middle-east" },
  { code: "BAH", name: "Bahrain International Airport", city: "Manama", country: "Bahrain", region: "middle-east" },
  { code: "MCT", name: "Muscat International Airport", city: "Muscat", country: "Oman", region: "middle-east" },
  { code: "AMM", name: "Queen Alia International Airport", city: "Amman", country: "Jordan", region: "middle-east" },
  { code: "TLV", name: "Ben Gurion Airport", city: "Tel Aviv", country: "Israel", region: "middle-east" },

  // Asia
  { code: "SIN", name: "Singapore Changi Airport", city: "Singapore", country: "Singapore", region: "asia" },
  { code: "HKG", name: "Hong Kong International Airport", city: "Hong Kong", country: "Hong Kong", region: "asia" },
  { code: "BKK", name: "Suvarnabhumi Airport", city: "Bangkok", country: "Thailand", region: "asia" },
  { code: "KUL", name: "Kuala Lumpur International Airport", city: "Kuala Lumpur", country: "Malaysia", region: "asia" },
  { code: "CGK", name: "Soekarno-Hatta International Airport", city: "Jakarta", country: "Indonesia", region: "asia" },
  { code: "MNL", name: "Ninoy Aquino International Airport", city: "Manila", country: "Philippines", region: "asia" },
  { code: "ICN", name: "Incheon International Airport", city: "Seoul", country: "South Korea", region: "asia" },
  { code: "NRT", name: "Narita International Airport", city: "Tokyo", country: "Japan", region: "asia" },
  { code: "HND", name: "Haneda Airport", city: "Tokyo", country: "Japan", region: "asia" },
  { code: "PEK", name: "Beijing Capital International Airport", city: "Beijing", country: "China", region: "asia" },
  { code: "PVG", name: "Shanghai Pudong International Airport", city: "Shanghai", country: "China", region: "asia" },
  { code: "DEL", name: "Indira Gandhi International Airport", city: "New Delhi", country: "India", region: "asia" },
  { code: "BOM", name: "Chhatrapati Shivaji Maharaj Airport", city: "Mumbai", country: "India", region: "asia" },
  { code: "BLR", name: "Kempegowda International Airport", city: "Bangalore", country: "India", region: "asia" },
  { code: "MAA", name: "Chennai International Airport", city: "Chennai", country: "India", region: "asia" },
  { code: "CCU", name: "Netaji Subhas Chandra Bose Airport", city: "Kolkata", country: "India", region: "asia" },
  { code: "CMB", name: "Bandaranaike International Airport", city: "Colombo", country: "Sri Lanka", region: "asia" },
  { code: "DAC", name: "Hazrat Shahjalal International Airport", city: "Dhaka", country: "Bangladesh", region: "asia" },
  { code: "KTM", name: "Tribhuvan International Airport", city: "Kathmandu", country: "Nepal", region: "asia" },
  { code: "SGN", name: "Tan Son Nhat International Airport", city: "Ho Chi Minh City", country: "Vietnam", region: "asia" },
  { code: "HAN", name: "Noi Bai International Airport", city: "Hanoi", country: "Vietnam", region: "asia" },

  // North America
  { code: "JFK", name: "John F. Kennedy International Airport", city: "New York", country: "USA", region: "north-america" },
  { code: "EWR", name: "Newark Liberty International Airport", city: "Newark", country: "USA", region: "north-america" },
  { code: "LGA", name: "LaGuardia Airport", city: "New York", country: "USA", region: "north-america" },
  { code: "LAX", name: "Los Angeles International Airport", city: "Los Angeles", country: "USA", region: "north-america" },
  { code: "ORD", name: "O'Hare International Airport", city: "Chicago", country: "USA", region: "north-america" },
  { code: "ATL", name: "Hartsfield-Jackson Atlanta Airport", city: "Atlanta", country: "USA", region: "north-america" },
  { code: "DFW", name: "Dallas/Fort Worth International Airport", city: "Dallas", country: "USA", region: "north-america" },
  { code: "MIA", name: "Miami International Airport", city: "Miami", country: "USA", region: "north-america" },
  { code: "SFO", name: "San Francisco International Airport", city: "San Francisco", country: "USA", region: "north-america" },
  { code: "SEA", name: "Seattle-Tacoma International Airport", city: "Seattle", country: "USA", region: "north-america" },
  { code: "BOS", name: "Boston Logan International Airport", city: "Boston", country: "USA", region: "north-america" },
  { code: "IAD", name: "Washington Dulles International Airport", city: "Washington D.C.", country: "USA", region: "north-america" },
  { code: "DEN", name: "Denver International Airport", city: "Denver", country: "USA", region: "north-america" },
  { code: "PHX", name: "Phoenix Sky Harbor International Airport", city: "Phoenix", country: "USA", region: "north-america" },
  { code: "IAH", name: "George Bush Intercontinental Airport", city: "Houston", country: "USA", region: "north-america" },
  { code: "YYZ", name: "Toronto Pearson International Airport", city: "Toronto", country: "Canada", region: "north-america" },
  { code: "YVR", name: "Vancouver International Airport", city: "Vancouver", country: "Canada", region: "north-america" },
  { code: "YUL", name: "Montréal-Trudeau International Airport", city: "Montreal", country: "Canada", region: "north-america" },
  { code: "MEX", name: "Mexico City International Airport", city: "Mexico City", country: "Mexico", region: "north-america" },
  { code: "CUN", name: "Cancún International Airport", city: "Cancún", country: "Mexico", region: "north-america" },

  // South America & Latin America
  { code: "GRU", name: "São Paulo/Guarulhos International Airport", city: "São Paulo", country: "Brazil", region: "south-america" },
  { code: "GIG", name: "Rio de Janeiro–Galeão International Airport", city: "Rio de Janeiro", country: "Brazil", region: "south-america" },
  { code: "BSB", name: "Presidente Juscelino Kubitschek Airport", city: "Brasília", country: "Brazil", region: "south-america" },
  { code: "CNF", name: "Tancredo Neves International Airport", city: "Belo Horizonte", country: "Brazil", region: "south-america" },
  { code: "SSA", name: "Deputado Luís Eduardo Magalhães Airport", city: "Salvador", country: "Brazil", region: "south-america" },
  { code: "REC", name: "Recife/Guararapes International Airport", city: "Recife", country: "Brazil", region: "south-america" },
  { code: "FOR", name: "Pinto Martins International Airport", city: "Fortaleza", country: "Brazil", region: "south-america" },
  { code: "POA", name: "Salgado Filho International Airport", city: "Porto Alegre", country: "Brazil", region: "south-america" },
  { code: "CWB", name: "Afonso Pena International Airport", city: "Curitiba", country: "Brazil", region: "south-america" },
  { code: "EZE", name: "Ministro Pistarini International Airport", city: "Buenos Aires", country: "Argentina", region: "south-america" },
  { code: "AEP", name: "Aeroparque Jorge Newbery", city: "Buenos Aires", country: "Argentina", region: "south-america" },
  { code: "COR", name: "Ingeniero Ambrosio Taravella Airport", city: "Córdoba", country: "Argentina", region: "south-america" },
  { code: "MDZ", name: "El Plumerillo Airport", city: "Mendoza", country: "Argentina", region: "south-america" },
  { code: "SCL", name: "Comodoro Arturo Merino Benítez Airport", city: "Santiago", country: "Chile", region: "south-america" },
  { code: "BOG", name: "El Dorado International Airport", city: "Bogotá", country: "Colombia", region: "south-america" },
  { code: "MDE", name: "José María Córdova International Airport", city: "Medellín", country: "Colombia", region: "south-america" },
  { code: "CTG", name: "Rafael Núñez International Airport", city: "Cartagena", country: "Colombia", region: "south-america" },
  { code: "CLO", name: "Alfonso Bonilla Aragón International Airport", city: "Cali", country: "Colombia", region: "south-america" },
  { code: "LIM", name: "Jorge Chávez International Airport", city: "Lima", country: "Peru", region: "south-america" },
  { code: "CUZ", name: "Alejandro Velasco Astete International Airport", city: "Cusco", country: "Peru", region: "south-america" },
  { code: "UIO", name: "Mariscal Sucre International Airport", city: "Quito", country: "Ecuador", region: "south-america" },
  { code: "GYE", name: "José Joaquín de Olmedo International Airport", city: "Guayaquil", country: "Ecuador", region: "south-america" },
  { code: "CCS", name: "Simón Bolívar International Airport", city: "Caracas", country: "Venezuela", region: "south-america" },
  { code: "LPB", name: "El Alto International Airport", city: "La Paz", country: "Bolivia", region: "south-america" },
  { code: "VVI", name: "Viru Viru International Airport", city: "Santa Cruz", country: "Bolivia", region: "south-america" },
  { code: "ASU", name: "Silvio Pettirossi International Airport", city: "Asunción", country: "Paraguay", region: "south-america" },
  { code: "MVD", name: "Carrasco International Airport", city: "Montevideo", country: "Uruguay", region: "south-america" },
  { code: "PTY", name: "Tocumen International Airport", city: "Panama City", country: "Panama", region: "south-america" },
  { code: "SJO", name: "Juan Santamaría International Airport", city: "San José", country: "Costa Rica", region: "south-america" },
  { code: "GUA", name: "La Aurora International Airport", city: "Guatemala City", country: "Guatemala", region: "south-america" },
  { code: "SAL", name: "Monseñor Óscar Arnulfo Romero Airport", city: "San Salvador", country: "El Salvador", region: "south-america" },
  { code: "TGU", name: "Toncontín International Airport", city: "Tegucigalpa", country: "Honduras", region: "south-america" },
  { code: "MGA", name: "Augusto C. Sandino International Airport", city: "Managua", country: "Nicaragua", region: "south-america" },
  { code: "BZE", name: "Philip S.W. Goldson International Airport", city: "Belize City", country: "Belize", region: "south-america" },
  { code: "HAV", name: "José Martí International Airport", city: "Havana", country: "Cuba", region: "south-america" },
  { code: "SDQ", name: "Las Américas International Airport", city: "Santo Domingo", country: "Dominican Republic", region: "south-america" },
  { code: "PUJ", name: "Punta Cana International Airport", city: "Punta Cana", country: "Dominican Republic", region: "south-america" },
  { code: "SJU", name: "Luis Muñoz Marín International Airport", city: "San Juan", country: "Puerto Rico", region: "south-america" },
  { code: "KIN", name: "Norman Manley International Airport", city: "Kingston", country: "Jamaica", region: "south-america" },
  { code: "MBJ", name: "Sangster International Airport", city: "Montego Bay", country: "Jamaica", region: "south-america" },
  { code: "NAS", name: "Lynden Pindling International Airport", city: "Nassau", country: "Bahamas", region: "south-america" },
  { code: "AUA", name: "Queen Beatrix International Airport", city: "Oranjestad", country: "Aruba", region: "south-america" },
  { code: "CUR", name: "Curaçao International Airport", city: "Willemstad", country: "Curaçao", region: "south-america" },
  { code: "POS", name: "Piarco International Airport", city: "Port of Spain", country: "Trinidad and Tobago", region: "south-america" },
  { code: "BGI", name: "Grantley Adams International Airport", city: "Bridgetown", country: "Barbados", region: "south-america" },

  // Australia & Oceania
  { code: "SYD", name: "Sydney Kingsford Smith Airport", city: "Sydney", country: "Australia", region: "oceania" },
  { code: "MEL", name: "Melbourne Airport", city: "Melbourne", country: "Australia", region: "oceania" },
  { code: "BNE", name: "Brisbane Airport", city: "Brisbane", country: "Australia", region: "oceania" },
  { code: "PER", name: "Perth Airport", city: "Perth", country: "Australia", region: "oceania" },
  { code: "AKL", name: "Auckland Airport", city: "Auckland", country: "New Zealand", region: "oceania" },
];

export const airlines: Airline[] = [
  // African Airlines
  { code: "ET", name: "Ethiopian Airlines", country: "Ethiopia", hubs: ["ADD"] },
  { code: "KQ", name: "Kenya Airways", country: "Kenya", hubs: ["NBO"] },
  { code: "SA", name: "South African Airways", country: "South Africa", hubs: ["JNB"] },
  { code: "MS", name: "EgyptAir", country: "Egypt", hubs: ["CAI"] },
  { code: "AT", name: "Royal Air Maroc", country: "Morocco", hubs: ["CMN"] },
  { code: "W3", name: "Arik Air", country: "Nigeria", hubs: ["LOS"] },
  { code: "P4", name: "Air Peace", country: "Nigeria", hubs: ["LOS", "ABV"] },
  { code: "5Z", name: "Green Africa Airways", country: "Nigeria", hubs: ["LOS"] },
  { code: "AW", name: "Africa World Airlines", country: "Ghana", hubs: ["ACC"] },

  // European Airlines
  { code: "BA", name: "British Airways", country: "United Kingdom", hubs: ["LHR", "LGW"] },
  { code: "VS", name: "Virgin Atlantic", country: "United Kingdom", hubs: ["LHR", "MAN"] },
  { code: "AF", name: "Air France", country: "France", hubs: ["CDG", "ORY"] },
  { code: "LH", name: "Lufthansa", country: "Germany", hubs: ["FRA", "MUC"] },
  { code: "KL", name: "KLM Royal Dutch Airlines", country: "Netherlands", hubs: ["AMS"] },
  { code: "IB", name: "Iberia", country: "Spain", hubs: ["MAD"] },
  { code: "AZ", name: "ITA Airways", country: "Italy", hubs: ["FCO"] },
  { code: "LX", name: "Swiss International Air Lines", country: "Switzerland", hubs: ["ZRH"] },
  { code: "OS", name: "Austrian Airlines", country: "Austria", hubs: ["VIE"] },
  { code: "SN", name: "Brussels Airlines", country: "Belgium", hubs: ["BRU"] },
  { code: "TP", name: "TAP Air Portugal", country: "Portugal", hubs: ["LIS"] },
  { code: "SK", name: "Scandinavian Airlines", country: "Denmark/Norway/Sweden", hubs: ["CPH", "ARN", "OSL"] },
  { code: "AY", name: "Finnair", country: "Finland", hubs: ["HEL"] },
  { code: "TK", name: "Turkish Airlines", country: "Turkey", hubs: ["IST"] },
  { code: "A3", name: "Aegean Airlines", country: "Greece", hubs: ["ATH"] },
  { code: "LO", name: "LOT Polish Airlines", country: "Poland", hubs: ["WAW"] },
  { code: "OK", name: "Czech Airlines", country: "Czech Republic", hubs: ["PRG"] },
  { code: "EI", name: "Aer Lingus", country: "Ireland", hubs: ["DUB"] },
  { code: "FR", name: "Ryanair", country: "Ireland", hubs: ["DUB", "STN"] },
  { code: "U2", name: "easyJet", country: "United Kingdom", hubs: ["LGW", "LTN"] },
  { code: "W6", name: "Wizz Air", country: "Hungary", hubs: ["BUD"] },
  { code: "VY", name: "Vueling", country: "Spain", hubs: ["BCN"] },

  // Middle Eastern Airlines
  { code: "EK", name: "Emirates", country: "UAE", hubs: ["DXB"] },
  { code: "EY", name: "Etihad Airways", country: "UAE", hubs: ["AUH"] },
  { code: "QR", name: "Qatar Airways", country: "Qatar", hubs: ["DOH"] },
  { code: "SV", name: "Saudia", country: "Saudi Arabia", hubs: ["JED", "RUH"] },
  { code: "GF", name: "Gulf Air", country: "Bahrain", hubs: ["BAH"] },
  { code: "WY", name: "Oman Air", country: "Oman", hubs: ["MCT"] },
  { code: "RJ", name: "Royal Jordanian", country: "Jordan", hubs: ["AMM"] },
  { code: "LY", name: "El Al Israel Airlines", country: "Israel", hubs: ["TLV"] },
  { code: "KU", name: "Kuwait Airways", country: "Kuwait", hubs: ["KWI"] },

  // Asian Airlines
  { code: "SQ", name: "Singapore Airlines", country: "Singapore", hubs: ["SIN"] },
  { code: "CX", name: "Cathay Pacific", country: "Hong Kong", hubs: ["HKG"] },
  { code: "TG", name: "Thai Airways", country: "Thailand", hubs: ["BKK"] },
  { code: "MH", name: "Malaysia Airlines", country: "Malaysia", hubs: ["KUL"] },
  { code: "AK", name: "AirAsia", country: "Malaysia", hubs: ["KUL"] },
  { code: "GA", name: "Garuda Indonesia", country: "Indonesia", hubs: ["CGK"] },
  { code: "PR", name: "Philippine Airlines", country: "Philippines", hubs: ["MNL"] },
  { code: "OZ", name: "Asiana Airlines", country: "South Korea", hubs: ["ICN"] },
  { code: "KE", name: "Korean Air", country: "South Korea", hubs: ["ICN"] },
  { code: "JL", name: "Japan Airlines", country: "Japan", hubs: ["NRT", "HND"] },
  { code: "NH", name: "All Nippon Airways", country: "Japan", hubs: ["NRT", "HND"] },
  { code: "CA", name: "Air China", country: "China", hubs: ["PEK"] },
  { code: "CZ", name: "China Southern Airlines", country: "China", hubs: ["CAN", "PEK"] },
  { code: "MU", name: "China Eastern Airlines", country: "China", hubs: ["PVG"] },
  { code: "AI", name: "Air India", country: "India", hubs: ["DEL", "BOM"] },
  { code: "6E", name: "IndiGo", country: "India", hubs: ["DEL", "BOM"] },
  { code: "UL", name: "SriLankan Airlines", country: "Sri Lanka", hubs: ["CMB"] },
  { code: "BG", name: "Biman Bangladesh Airlines", country: "Bangladesh", hubs: ["DAC"] },
  { code: "VN", name: "Vietnam Airlines", country: "Vietnam", hubs: ["SGN", "HAN"] },
  { code: "VJ", name: "VietJet Air", country: "Vietnam", hubs: ["SGN", "HAN"] },

  // North American Airlines
  { code: "AA", name: "American Airlines", country: "USA", hubs: ["DFW", "MIA", "ORD"] },
  { code: "DL", name: "Delta Air Lines", country: "USA", hubs: ["ATL", "JFK", "LAX"] },
  { code: "UA", name: "United Airlines", country: "USA", hubs: ["ORD", "EWR", "IAH", "SFO"] },
  { code: "WN", name: "Southwest Airlines", country: "USA", hubs: ["DAL", "PHX"] },
  { code: "B6", name: "JetBlue Airways", country: "USA", hubs: ["JFK", "BOS"] },
  { code: "AS", name: "Alaska Airlines", country: "USA", hubs: ["SEA"] },
  { code: "AC", name: "Air Canada", country: "Canada", hubs: ["YYZ", "YVR", "YUL"] },
  { code: "WS", name: "WestJet", country: "Canada", hubs: ["YYC"] },
  { code: "AM", name: "Aeroméxico", country: "Mexico", hubs: ["MEX"] },

  // South American & Latin American Airlines
  { code: "LA", name: "LATAM Airlines", country: "Chile/Brazil", hubs: ["SCL", "GRU", "LIM", "BOG"] },
  { code: "AV", name: "Avianca", country: "Colombia", hubs: ["BOG", "SJO", "SAL"] },
  { code: "G3", name: "Gol Transportes Aéreos", country: "Brazil", hubs: ["GRU", "GIG"] },
  { code: "AR", name: "Aerolíneas Argentinas", country: "Argentina", hubs: ["EZE", "AEP"] },
  { code: "CM", name: "Copa Airlines", country: "Panama", hubs: ["PTY"] },
  { code: "JA", name: "JetSMART", country: "Chile", hubs: ["SCL"] },
  { code: "H2", name: "Sky Airline", country: "Chile", hubs: ["SCL"] },
  { code: "AD", name: "Azul Brazilian Airlines", country: "Brazil", hubs: ["VCP", "CNF"] },
  { code: "P5", name: "Wingo", country: "Colombia", hubs: ["BOG"] },
  { code: "XL", name: "LATAM Ecuador", country: "Ecuador", hubs: ["UIO", "GYE"] },
  { code: "LP", name: "LATAM Peru", country: "Peru", hubs: ["LIM"] },
  { code: "4O", name: "Interjet", country: "Mexico", hubs: ["MEX"] },
  { code: "Y4", name: "Volaris", country: "Mexico", hubs: ["MEX", "GDL", "TIJ"] },
  { code: "VB", name: "VivaAerobus", country: "Mexico", hubs: ["MEX", "MTY"] },
  { code: "NK", name: "Spirit Airlines", country: "USA", hubs: ["FLL", "MCO"] },
  { code: "F9", name: "Frontier Airlines", country: "USA", hubs: ["DEN"] },

  // Australian Airlines
  { code: "QF", name: "Qantas", country: "Australia", hubs: ["SYD", "MEL"] },
  { code: "VA", name: "Virgin Australia", country: "Australia", hubs: ["SYD", "BNE"] },
  { code: "JQ", name: "Jetstar", country: "Australia", hubs: ["MEL"] },
  { code: "NZ", name: "Air New Zealand", country: "New Zealand", hubs: ["AKL"] },
];

// Common routes with airlines that operate them
export const commonRoutes: Record<string, string[]> = {
  // Nigeria to Europe
  "LOS-LHR": ["BA", "VS", "ET", "P4"],
  "LOS-AMS": ["KL", "P4"],
  "LOS-FRA": ["LH"],
  "LOS-CDG": ["AF"],
  "LOS-IST": ["TK"],
  "ABV-LHR": ["BA"],
  "ABV-IST": ["TK"],
  
  // Nigeria to Middle East
  "LOS-DXB": ["EK", "P4"],
  "LOS-DOH": ["QR"],
  "LOS-ADD": ["ET"],
  "ABV-DXB": ["EK"],
  
  // Nigeria to USA (via hubs)
  "LOS-JFK": ["DL"],
  "LOS-ATL": ["DL"],
  
  // Europe internal
  "LHR-CDG": ["BA", "AF"],
  "LHR-FRA": ["BA", "LH"],
  "LHR-AMS": ["BA", "KL"],
  "AMS-CDG": ["AF", "KL"],
  "FRA-MUC": ["LH"],
  "CDG-FCO": ["AF", "AZ"],
  
  // Middle East hubs
  "DXB-LHR": ["EK", "BA"],
  "DXB-JFK": ["EK"],
  "DXB-SIN": ["EK", "SQ"],
  "DOH-LHR": ["QR", "BA"],
  "DOH-JFK": ["QR"],
  "IST-LHR": ["TK", "BA"],
  "IST-JFK": ["TK"],
  "ADD-LHR": ["ET"],
  "ADD-DXB": ["ET", "EK"],
  
  // Africa connections
  "ADD-LOS": ["ET"],
  "ADD-ACC": ["ET"],
  "ADD-NBO": ["ET", "KQ"],
  "NBO-LHR": ["BA", "KQ"],
  "JNB-LHR": ["BA", "SA", "VS"],
  "CAI-LHR": ["BA", "MS"],
  
  // USA connections
  "JFK-LHR": ["BA", "AA", "DL", "VS"],
  "JFK-CDG": ["AF", "DL"],
  "LAX-LHR": ["BA", "AA", "VS"],
  "ATL-LHR": ["DL", "BA", "VS"],
  
  // USA/Canada to Latin America - Direct flights
  "MIA-GRU": ["AA", "LA"],
  "MIA-BOG": ["AA", "AV"],
  "MIA-LIM": ["AA", "LA"],
  "MIA-SCL": ["AA", "LA"],
  "MIA-EZE": ["AA", "AR"],
  "MIA-PTY": ["AA", "CM"],
  "MIA-SDQ": ["AA", "JB"],
  "MIA-HAV": ["AA"],
  "MIA-SJU": ["AA", "JB"],
  "MIA-KIN": ["AA"],
  "MIA-NAS": ["AA", "JB"],
  "MIA-CUN": ["AA", "AM"],
  "MIA-MEX": ["AA", "AM"],
  "MIA-SJO": ["AA", "AV"],
  "MIA-GUA": ["AA", "AV"],
  "MIA-CTG": ["AA", "AV"],
  "MIA-MDE": ["AA", "AV"],
  "MIA-UIO": ["AA", "LA"],
  "MIA-GYE": ["AA", "LA"],
  "MIA-CCS": ["AA"],
  "MIA-AUA": ["AA"],
  "MIA-CUR": ["AA"],
  "MIA-POS": ["AA"],
  "MIA-BGI": ["AA"],
  
  "JFK-GRU": ["DL", "LA", "AA"],
  "JFK-EZE": ["AA", "AR"],
  "JFK-BOG": ["DL", "AV", "AA"],
  "JFK-LIM": ["DL", "LA"],
  "JFK-SCL": ["DL", "LA"],
  "JFK-SDQ": ["DL", "JB"],
  "JFK-SJU": ["DL", "JB", "AA"],
  "JFK-KIN": ["DL", "AA"],
  "JFK-PTY": ["CM", "DL"],
  "JFK-MEX": ["DL", "AM"],
  "JFK-CUN": ["DL", "AA"],
  
  "LAX-MEX": ["DL", "AA", "AM"],
  "LAX-GRU": ["LA", "AA"],
  "LAX-SCL": ["LA", "AA"],
  "LAX-LIM": ["LA"],
  "LAX-BOG": ["AV"],
  "LAX-SJO": ["AA", "AV"],
  "LAX-GUA": ["AA", "AV"],
  "LAX-CUN": ["AA", "DL"],
  
  "IAH-MEX": ["UA", "AM"],
  "IAH-GRU": ["UA"],
  "IAH-BOG": ["UA", "AV"],
  "IAH-LIM": ["UA", "LA"],
  "IAH-SCL": ["UA", "LA"],
  "IAH-EZE": ["UA"],
  "IAH-PTY": ["UA", "CM"],
  "IAH-SJO": ["UA", "AV"],
  "IAH-GUA": ["UA", "AV"],
  "IAH-SAL": ["UA", "AV"],
  "IAH-CUN": ["UA"],
  
  "DFW-MEX": ["AA", "AM"],
  "DFW-GRU": ["AA"],
  "DFW-EZE": ["AA"],
  "DFW-SCL": ["AA", "LA"],
  "DFW-LIM": ["AA", "LA"],
  "DFW-BOG": ["AA", "AV"],
  "DFW-CUN": ["AA"],
  "DFW-SJO": ["AA"],
  
  "ATL-MEX": ["DL", "AM"],
  "ATL-GRU": ["DL"],
  "ATL-BOG": ["DL", "AV"],
  "ATL-LIM": ["DL"],
  "ATL-PTY": ["DL", "CM"],
  "ATL-SJO": ["DL"],
  "ATL-CUN": ["DL"],
  
  "ORD-MEX": ["UA", "AA", "AM"],
  "ORD-GRU": ["UA"],
  "ORD-SCL": ["UA", "LA"],
  "ORD-CUN": ["UA", "AA"],
  
  "DEN-MEX": ["UA", "F9"],
  "DEN-CUN": ["UA", "F9"],
  
  "SFO-MEX": ["UA", "AM"],
  "SFO-GRU": ["UA"],
  "SFO-SCL": ["LA"],
  
  "BOS-CUN": ["JB", "AA"],
  "BOS-SJU": ["JB"],
  
  // Canada to Latin America
  "YYZ-GRU": ["AC"],
  "YYZ-BOG": ["AC", "AV"],
  "YYZ-LIM": ["AC", "LA"],
  "YYZ-SCL": ["AC", "LA"],
  "YYZ-EZE": ["AC", "AR"],
  "YYZ-MEX": ["AC", "AM"],
  "YYZ-CUN": ["AC", "WS"],
  "YYZ-PTY": ["CM"],
  "YYZ-HAV": ["AC"],
  "YYZ-SDQ": ["AC"],
  "YYZ-SJU": ["AC"],
  
  "YVR-MEX": ["AC", "AM"],
  "YVR-CUN": ["AC", "WS"],
  
  "YUL-CUN": ["AC", "WS"],
  "YUL-HAV": ["AC"],
  "YUL-MEX": ["AC", "AM"],
  
  // Panama Hub connections (Copa)
  "PTY-GRU": ["CM"],
  "PTY-EZE": ["CM"],
  "PTY-BOG": ["CM", "AV"],
  "PTY-LIM": ["CM", "LA"],
  "PTY-SCL": ["CM", "LA"],
  "PTY-MEX": ["CM", "AM"],
  "PTY-CUN": ["CM"],
  "PTY-SJO": ["CM"],
  "PTY-GUA": ["CM", "AV"],
  "PTY-SAL": ["CM", "AV"],
  "PTY-SDQ": ["CM"],
  "PTY-HAV": ["CM"],
  "PTY-CCS": ["CM"],
  "PTY-UIO": ["CM"],
  "PTY-CTG": ["CM"],
  "PTY-MDE": ["CM", "AV"],
  
  // Intra-Latin America
  "GRU-EZE": ["LA", "AR", "G3"],
  "GRU-SCL": ["LA"],
  "GRU-BOG": ["LA", "AV"],
  "GRU-LIM": ["LA"],
  "GRU-MEX": ["AM", "LA"],
  "EZE-SCL": ["LA", "AR"],
  "EZE-LIM": ["LA"],
  "EZE-BOG": ["AV"],
  "BOG-LIM": ["LA", "AV"],
  "BOG-MEX": ["AV", "AM"],
  "BOG-SCL": ["LA", "AV"],
  "SCL-LIM": ["LA"],
  "SCL-MEX": ["LA", "AM"],
  "LIM-MEX": ["LA", "AM"],
};

// Popular transit hubs with their full airport info
export const popularTransitHubs: Airport[] = [
  airports.find(a => a.code === "DXB")!,
  airports.find(a => a.code === "IST")!,
  airports.find(a => a.code === "DOH")!,
  airports.find(a => a.code === "ADD")!,
  airports.find(a => a.code === "AMS")!,
  airports.find(a => a.code === "FRA")!,
  airports.find(a => a.code === "LHR")!,
  airports.find(a => a.code === "CDG")!,
  airports.find(a => a.code === "SIN")!,
  airports.find(a => a.code === "JFK")!,
  airports.find(a => a.code === "MIA")!,
  airports.find(a => a.code === "PTY")!,
  airports.find(a => a.code === "GRU")!,
  airports.find(a => a.code === "BOG")!,
].filter(Boolean);

// Search functions
export const searchAirports = (query: string): Airport[] => {
  if (!query) return airports.slice(0, 10);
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
  if (!query) return airlines.slice(0, 10);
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

// Get airlines that fly a specific route
export const getAirlinesForRoute = (fromCode: string, toCode: string): Airline[] => {
  const routeKey = `${fromCode.toUpperCase()}-${toCode.toUpperCase()}`;
  const reverseKey = `${toCode.toUpperCase()}-${fromCode.toUpperCase()}`;
  
  const airlineCodes = commonRoutes[routeKey] || commonRoutes[reverseKey] || [];
  
  if (airlineCodes.length > 0) {
    return airlineCodes.map(code => getAirlineByCode(code)).filter(Boolean) as Airline[];
  }
  
  // Fallback: return airlines that have hubs at either airport
  const fromAirport = getAirportByCode(fromCode);
  const toAirport = getAirportByCode(toCode);
  
  if (!fromAirport || !toAirport) return airlines.slice(0, 5);
  
  const hubAirlines = airlines.filter(airline => 
    airline.hubs.includes(fromCode.toUpperCase()) || 
    airline.hubs.includes(toCode.toUpperCase())
  );
  
  if (hubAirlines.length > 0) return hubAirlines;
  
  // Return major international airlines as fallback
  return ["EK", "QR", "TK", "BA", "LH", "AF", "ET"].map(code => getAirlineByCode(code)).filter(Boolean) as Airline[];
};

// Suggest transit airports based on origin and destination
export const suggestTransitAirports = (fromCode: string, toCode: string): Airport[] => {
  const fromAirport = getAirportByCode(fromCode);
  const toAirport = getAirportByCode(toCode);
  
  if (!fromAirport || !toAirport) return popularTransitHubs.slice(0, 4);
  
  // Define logical transit routes based on regions
  const transitMap: Record<string, Record<string, string[]>> = {
    'africa': {
      'europe': ['ADD', 'CAI', 'IST'],
      'north-america': ['ADD', 'DXB', 'DOH', 'LHR'],
      'asia': ['ADD', 'DXB', 'DOH'],
      'middle-east': ['ADD', 'CAI'],
      'oceania': ['DXB', 'DOH', 'SIN'],
      'south-america': ['ADD', 'LHR', 'CDG', 'GRU'],
    },
    'europe': {
      'africa': ['IST', 'ADD', 'CDG'],
      'asia': ['DXB', 'DOH', 'IST', 'AMS'],
      'north-america': ['LHR', 'AMS', 'FRA'],
      'oceania': ['DXB', 'SIN', 'DOH'],
      'south-america': ['MAD', 'LIS', 'CDG', 'MIA'],
    },
    'middle-east': {
      'europe': ['IST'],
      'north-america': ['LHR', 'FRA'],
      'asia': ['SIN', 'BKK'],
      'africa': ['ADD', 'NBO'],
      'south-america': ['LHR', 'CDG', 'MIA'],
    },
    'asia': {
      'europe': ['DXB', 'DOH', 'IST'],
      'africa': ['DXB', 'DOH', 'ADD'],
      'north-america': ['ICN', 'NRT', 'HKG'],
      'south-america': ['LAX', 'SFO', 'DFW'],
    },
    'north-america': {
      'africa': ['LHR', 'CDG', 'ADD'],
      'europe': ['DUB', 'LHR'],
      'asia': ['LAX', 'SFO', 'ICN'],
      'oceania': ['LAX', 'SFO'],
      'south-america': ['MIA', 'PTY', 'IAH', 'DFW'],
    },
    'south-america': {
      'north-america': ['MIA', 'PTY', 'IAH', 'DFW'],
      'europe': ['GRU', 'BOG', 'LIM', 'MAD', 'LIS'],
      'africa': ['GRU', 'LHR', 'CDG'],
      'asia': ['LAX', 'SFO', 'DFW'],
      'middle-east': ['GRU', 'LHR', 'CDG'],
      'oceania': ['SCL', 'LAX', 'SYD'],
    },
  };
  
  const suggestedCodes = transitMap[fromAirport.region]?.[toAirport.region] || ['DXB', 'DOH', 'IST', 'LHR'];
  
  return suggestedCodes
    .map(code => getAirportByCode(code))
    .filter((a): a is Airport => a !== undefined && a.code !== fromCode && a.code !== toCode)
    .slice(0, 4);
};

// Generate realistic flight number
export const generateFlightNumber = (airlineCode: string): string => {
  const airline = getAirlineByCode(airlineCode);
  if (!airline) {
    const number = Math.floor(Math.random() * 900) + 100;
    return `${airlineCode.toUpperCase().substring(0, 2)}${number}`;
  }
  const number = Math.floor(Math.random() * 900) + 100;
  return `${airline.code}${number}`;
};

// Generate realistic departure time
export const generateDepartureTime = (): string => {
  const hour = Math.floor(Math.random() * 24);
  const minute = Math.floor(Math.random() * 12) * 5;
  return `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
};

// Calculate arrival time based on departure and duration
export const calculateArrivalTime = (departureTime: string, durationMinutes: number): string => {
  const [hours, minutes] = departureTime.split(':').map(Number);
  const totalMinutes = hours * 60 + minutes + durationMinutes;
  const arrivalHours = Math.floor(totalMinutes / 60) % 24;
  const arrivalMinutes = totalMinutes % 60;
  return `${arrivalHours.toString().padStart(2, '0')}:${arrivalMinutes.toString().padStart(2, '0')}`;
};

// Estimate flight duration based on regions
export const estimateFlightDuration = (fromCode: string, toCode: string): { duration: string; minutes: number } => {
  const fromAirport = getAirportByCode(fromCode);
  const toAirport = getAirportByCode(toCode);
  
  if (!fromAirport || !toAirport) {
    return { duration: "4h 30m", minutes: 270 };
  }
  
  // Duration estimates in minutes by region pairs
  const durationMap: Record<string, Record<string, [number, number]>> = {
    'africa': {
      'africa': [60, 240],
      'europe': [300, 480],
      'middle-east': [300, 420],
      'asia': [480, 720],
      'north-america': [720, 960],
      'south-america': [600, 840],
      'oceania': [900, 1200],
    },
    'europe': {
      'africa': [300, 480],
      'europe': [60, 240],
      'middle-east': [240, 360],
      'asia': [480, 720],
      'north-america': [420, 600],
      'south-america': [600, 840],
      'oceania': [900, 1200],
    },
    'middle-east': {
      'africa': [300, 420],
      'europe': [240, 360],
      'middle-east': [60, 180],
      'asia': [300, 540],
      'north-america': [720, 960],
      'oceania': [720, 960],
    },
    'asia': {
      'africa': [480, 720],
      'europe': [480, 720],
      'middle-east': [300, 540],
      'asia': [120, 360],
      'north-america': [600, 900],
      'oceania': [420, 600],
    },
    'north-america': {
      'africa': [720, 960],
      'europe': [420, 600],
      'middle-east': [720, 960],
      'asia': [600, 900],
      'north-america': [180, 360],
      'south-america': [360, 600],
      'oceania': [780, 1020],
    },
    'south-america': {
      'africa': [600, 840],
      'europe': [600, 840],
      'north-america': [360, 600],
      'south-america': [120, 360],
    },
    'oceania': {
      'asia': [420, 600],
      'middle-east': [720, 960],
      'europe': [900, 1200],
      'north-america': [780, 1020],
      'oceania': [180, 300],
    },
  };
  
  const range = durationMap[fromAirport.region]?.[toAirport.region] || [240, 480];
  const minutes = Math.floor(Math.random() * (range[1] - range[0])) + range[0];
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  
  return { 
    duration: `${hours}h ${mins}m`,
    minutes 
  };
};

// Extract airport code from display string like "Lagos (LOS)"
export const extractAirportCode = (displayString: string): string => {
  const match = displayString.match(/\(([A-Z]{3})\)/);
  return match ? match[1] : displayString.toUpperCase().substring(0, 3);
};

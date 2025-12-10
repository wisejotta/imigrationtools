import jsPDF from 'jspdf';
import { Airport, Airline, getAirportByCode, getAirlineByName, generateFlightNumber, generateDepartureTime, estimateFlightDuration } from '@/data/flightData';

interface FlightLeg {
  id: string;
  from: string;
  to: string;
  date: string;
  airline: string;
}

interface PassengerInfo {
  fullName: string;
  passportNumber: string;
  nationality: string;
}

interface EnhancedFlightDetails {
  flightNumber: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  aircraft: string;
  cabinClass: string;
  baggage: string;
  seatNumber: string;
  gate: string;
  terminal: string;
}

const aircraftTypes = [
  "Boeing 777-300ER",
  "Boeing 787-9 Dreamliner",
  "Airbus A380-800",
  "Airbus A350-900",
  "Boeing 737-800",
  "Airbus A320neo",
  "Boeing 777-200LR",
  "Airbus A330-300",
];

const generateEnhancedDetails = (leg: FlightLeg): EnhancedFlightDetails => {
  const airline = getAirlineByName(leg.airline);
  const airlineCode = airline?.code || leg.airline.substring(0, 2).toUpperCase();
  
  const departureTime = generateDepartureTime();
  const duration = estimateFlightDuration(leg.from.split('(')[1]?.replace(')', '') || leg.from, leg.to.split('(')[1]?.replace(')', '') || leg.to);
  
  // Calculate arrival time (simplified)
  const durationHours = parseInt(duration.split('h')[0]) || 3;
  const durationMinutes = parseInt(duration.split('h')[1]?.replace('m', '').trim()) || 0;
  const [depHour, depMin] = departureTime.split(':').map(Number);
  let arrHour = (depHour + durationHours) % 24;
  let arrMin = (depMin + durationMinutes) % 60;
  if (depMin + durationMinutes >= 60) arrHour = (arrHour + 1) % 24;
  const arrivalTime = `${arrHour.toString().padStart(2, '0')}:${arrMin.toString().padStart(2, '0')}`;
  
  const seatRow = Math.floor(Math.random() * 40) + 1;
  const seatLetter = ['A', 'B', 'C', 'D', 'E', 'F', 'J', 'K'][Math.floor(Math.random() * 8)];
  
  return {
    flightNumber: generateFlightNumber(airlineCode),
    departureTime,
    arrivalTime,
    duration,
    aircraft: aircraftTypes[Math.floor(Math.random() * aircraftTypes.length)],
    cabinClass: "Economy",
    baggage: "23kg checked + 7kg cabin",
    seatNumber: `${seatRow}${seatLetter}`,
    gate: `${String.fromCharCode(65 + Math.floor(Math.random() * 10))}${Math.floor(Math.random() * 50) + 1}`,
    terminal: `T${Math.floor(Math.random() * 4) + 1}`,
  };
};

const formatDate = (dateStr: string): string => {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const formatLongDate = (dateStr: string): string => {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

export const generateBookingPDF = (
  passengerInfo: PassengerInfo,
  flightLegs: FlightLeg[],
  bookingRef: string,
  isPaid: boolean
): void => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;
  let yPos = margin;

  // Colors
  const primaryColor: [number, number, number] = [59, 130, 246]; // Blue
  const textColor: [number, number, number] = [31, 41, 55];
  const mutedColor: [number, number, number] = [107, 114, 128];

  // Helper functions
  const addText = (text: string, x: number, y: number, options?: { 
    fontSize?: number; 
    fontStyle?: 'normal' | 'bold'; 
    color?: [number, number, number];
    align?: 'left' | 'center' | 'right';
  }) => {
    const { fontSize = 10, fontStyle = 'normal', color = textColor, align = 'left' } = options || {};
    doc.setFontSize(fontSize);
    doc.setFont('helvetica', fontStyle);
    doc.setTextColor(...color);
    
    if (align === 'center') {
      doc.text(text, pageWidth / 2, y, { align: 'center' });
    } else if (align === 'right') {
      doc.text(text, pageWidth - margin, y, { align: 'right' });
    } else {
      doc.text(text, x, y);
    }
  };

  const drawLine = (y: number) => {
    doc.setDrawColor(229, 231, 235);
    doc.setLineWidth(0.5);
    doc.line(margin, y, pageWidth - margin, y);
  };

  // Watermark for unpaid
  if (!isPaid) {
    doc.setFontSize(60);
    doc.setTextColor(200, 200, 200);
    doc.setFont('helvetica', 'bold');
    
    doc.saveGraphicsState();
    const centerX = pageWidth / 2;
    const centerY = doc.internal.pageSize.getHeight() / 2;
    
    // Rotate and draw watermark
    doc.text("SAMPLE", centerX, centerY, { 
      align: 'center',
      angle: 45
    });
    
    doc.setFontSize(20);
    doc.text("NOT VALID FOR TRAVEL", centerX, centerY + 30, { 
      align: 'center',
      angle: 45
    });
    doc.restoreGraphicsState();
  }

  // Header with gradient effect (simulated with rectangle)
  doc.setFillColor(...primaryColor);
  doc.rect(0, 0, pageWidth, 45, 'F');

  // Logo placeholder
  doc.setFillColor(255, 255, 255);
  doc.roundedRect(margin, 10, 25, 25, 3, 3, 'F');
  doc.setFontSize(16);
  doc.setTextColor(59, 130, 246);
  doc.setFont('helvetica', 'bold');
  doc.text("✈", margin + 8, 27);

  // Header text
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.text("Flight Itinerary", margin + 32, 20);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text("E-Ticket Confirmation", margin + 32, 28);

  // Booking reference
  doc.setFontSize(9);
  doc.text("Booking Reference", pageWidth - margin - 40, 18);
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text(bookingRef, pageWidth - margin - 40, 30);

  yPos = 55;

  // Issue date
  addText(`Issue Date: ${new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}`, margin, yPos, { fontSize: 9, color: mutedColor });
  yPos += 15;

  // Passenger Information Section
  addText("PASSENGER INFORMATION", margin, yPos, { fontSize: 11, fontStyle: 'bold', color: primaryColor });
  yPos += 8;
  drawLine(yPos);
  yPos += 10;

  // Passenger details in columns
  const col1 = margin;
  const col2 = margin + 60;
  const col3 = margin + 120;

  addText("Passenger Name", col1, yPos, { fontSize: 8, color: mutedColor });
  addText("Passport Number", col2, yPos, { fontSize: 8, color: mutedColor });
  addText("Nationality", col3, yPos, { fontSize: 8, color: mutedColor });
  yPos += 6;
  addText(passengerInfo.fullName.toUpperCase(), col1, yPos, { fontSize: 11, fontStyle: 'bold' });
  addText(passengerInfo.passportNumber.toUpperCase(), col2, yPos, { fontSize: 11, fontStyle: 'bold' });
  addText(passengerInfo.nationality, col3, yPos, { fontSize: 11, fontStyle: 'bold' });
  yPos += 15;

  // Flight Details Section
  addText("FLIGHT ITINERARY", margin, yPos, { fontSize: 11, fontStyle: 'bold', color: primaryColor });
  yPos += 8;
  drawLine(yPos);
  yPos += 10;

  // Each flight leg
  flightLegs.forEach((leg, index) => {
    const details = generateEnhancedDetails(leg);
    
    // Check if we need a new page
    if (yPos > 240) {
      doc.addPage();
      yPos = margin;
    }

    // Flight segment header
    doc.setFillColor(249, 250, 251);
    doc.roundedRect(margin, yPos - 3, pageWidth - margin * 2, isPaid ? 75 : 45, 2, 2, 'F');
    
    addText(`Flight ${index + 1}`, margin + 5, yPos + 5, { fontSize: 9, fontStyle: 'bold', color: primaryColor });
    if (index > 0) {
      addText("CONNECTION", margin + 35, yPos + 5, { fontSize: 7, color: [234, 88, 12] });
    }
    addText(details.flightNumber, pageWidth - margin - 25, yPos + 5, { fontSize: 10, fontStyle: 'bold' });
    yPos += 15;

    // Route visualization
    const routeY = yPos;
    
    // Departure
    addText("DEPARTURE", margin + 5, routeY, { fontSize: 7, color: mutedColor });
    addText(leg.from, margin + 5, routeY + 6, { fontSize: 11, fontStyle: 'bold' });
    addText(formatDate(leg.date), margin + 5, routeY + 12, { fontSize: 8, color: mutedColor });
    
    if (isPaid) {
      addText(details.departureTime, margin + 5, routeY + 18, { fontSize: 10, fontStyle: 'bold', color: primaryColor });
      addText(`Terminal ${details.terminal}`, margin + 5, routeY + 24, { fontSize: 8, color: mutedColor });
    }

    // Arrow and airline
    const centerX = pageWidth / 2;
    doc.setDrawColor(...primaryColor);
    doc.setLineWidth(0.5);
    doc.line(centerX - 30, routeY + 8, centerX + 30, routeY + 8);
    doc.setFillColor(...primaryColor);
    doc.triangle(centerX + 30, routeY + 8, centerX + 25, routeY + 5, centerX + 25, routeY + 11, 'F');
    addText(leg.airline, centerX, routeY + 16, { fontSize: 8, color: mutedColor, align: 'center' });
    
    if (isPaid) {
      addText(details.duration, centerX, routeY + 22, { fontSize: 7, color: mutedColor, align: 'center' });
    }

    // Arrival
    addText("ARRIVAL", pageWidth - margin - 45, routeY, { fontSize: 7, color: mutedColor });
    addText(leg.to, pageWidth - margin - 45, routeY + 6, { fontSize: 11, fontStyle: 'bold' });
    addText(formatDate(leg.date), pageWidth - margin - 45, routeY + 12, { fontSize: 8, color: mutedColor });
    
    if (isPaid) {
      addText(details.arrivalTime, pageWidth - margin - 45, routeY + 18, { fontSize: 10, fontStyle: 'bold', color: primaryColor });
    }

    yPos = routeY + (isPaid ? 35 : 25);

    // Additional details for paid version
    if (isPaid) {
      yPos += 5;
      const detailsRow = yPos;
      const detailCol1 = margin + 5;
      const detailCol2 = margin + 45;
      const detailCol3 = margin + 90;
      const detailCol4 = margin + 130;

      addText("Aircraft", detailCol1, detailsRow, { fontSize: 7, color: mutedColor });
      addText(details.aircraft, detailCol1, detailsRow + 5, { fontSize: 8 });

      addText("Cabin Class", detailCol2, detailsRow, { fontSize: 7, color: mutedColor });
      addText(details.cabinClass, detailCol2, detailsRow + 5, { fontSize: 8 });

      addText("Seat", detailCol3, detailsRow, { fontSize: 7, color: mutedColor });
      addText(details.seatNumber, detailCol3, detailsRow + 5, { fontSize: 8 });

      addText("Baggage", detailCol4, detailsRow, { fontSize: 7, color: mutedColor });
      addText(details.baggage, detailCol4, detailsRow + 5, { fontSize: 8 });

      yPos += 20;
    }

    yPos += 10;
  });

  // Important Information Section
  if (yPos > 220) {
    doc.addPage();
    yPos = margin;
  }

  yPos += 5;
  addText("IMPORTANT INFORMATION", margin, yPos, { fontSize: 11, fontStyle: 'bold', color: primaryColor });
  yPos += 8;
  drawLine(yPos);
  yPos += 10;

  const importantNotes = [
    "• Please arrive at the airport at least 3 hours before international flights.",
    "• Carry a valid passport and necessary travel documents.",
    "• Check-in online to save time at the airport.",
    "• Contact the airline directly for any flight changes or cancellations.",
  ];

  if (isPaid) {
    importantNotes.push(
      "• Baggage allowance may vary by route and ticket class.",
      "• Seat assignments are subject to change by the airline.",
      "• Ensure your passport is valid for at least 6 months beyond travel date."
    );
  }

  importantNotes.forEach(note => {
    addText(note, margin, yPos, { fontSize: 8, color: mutedColor });
    yPos += 6;
  });

  // Footer
  yPos += 10;
  drawLine(yPos);
  yPos += 8;
  
  addText("This document is for immigration and visa application purposes only.", margin, yPos, { fontSize: 8, color: mutedColor, align: 'center' });
  yPos += 5;
  addText("It is not a valid ticket for travel. Actual bookings must be made through the airline.", margin, yPos, { fontSize: 8, color: mutedColor, align: 'center' });

  // Save the PDF
  const filename = isPaid 
    ? `CarryMate_Booking_${bookingRef}.pdf` 
    : `CarryMate_Preview_${bookingRef}.pdf`;
  doc.save(filename);
};

export interface Seat {
  id: string;      // e.g. "A1", "F10", "J20"
  row: string;     // e.g. "A", "B", ... "J"
  number: number;  // 1 to 20
  status: "available" | "occupied" | "selected";
  isVIP?: boolean;
}

export const ROWS = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"];
export const SEATS_PER_ROW = 20;

// Pseudo-random generator based on showtimeId string seed for consistent occupied seats per showtime
function pseudoRandom(seed: string) {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = seed.charCodeAt(i) + ((hash << 5) - hash);
  }
  return function () {
    const x = Math.sin(hash++) * 10000;
    return x - Math.floor(x);
  };
}

export function generateSeatsForShowtime(showtimeId: string): Seat[] {
  const rng = pseudoRandom(showtimeId || "default-showtime");
  const seats: Seat[] = [];

  ROWS.forEach((row, rowIndex) => {
    for (let num = 1; num <= SEATS_PER_ROW; num++) {
      const seatId = `${row}${num}`;
      
      // Approximately 30-40% of seats are occupied
      // Middle seats (rows D-G, numbers 6-15) have higher occupancy chance
      let occupiedChance = 0.25;
      if (["D", "E", "F", "G"].includes(row) && num >= 6 && num <= 15) {
        occupiedChance = 0.55;
      }

      const isOccupied = rng() < occupiedChance;
      const isVIPRow = row === "A" || row === "B"; // Top rows or front rows

      seats.push({
        id: seatId,
        row,
        number: num,
        status: isOccupied ? "occupied" : "available",
        isVIP: isVIPRow
      });
    }
  });

  return seats;
}

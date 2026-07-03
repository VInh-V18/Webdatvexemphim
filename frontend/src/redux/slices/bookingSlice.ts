import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Movie, Seat, Showtime } from '../../types/models';

export interface SelectedSeat extends Seat {
  price: number | string;
}

interface BookingState {
  showtimeId: number | null;
  movie: Movie | null;
  showtime: Showtime | null;
  selectedSeats: SelectedSeat[];
}

// Holds the in-progress booking selection while the user moves through
// the Movie Detail -> Booking -> Payment flow.
const initialState: BookingState = {
  showtimeId: null,
  movie: null,
  showtime: null,
  selectedSeats: [],
};

const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    setShowtime: (state, action: PayloadAction<{ showtime: Showtime; movie: Movie }>) => {
      state.showtimeId = action.payload.showtime.id;
      state.movie = action.payload.movie;
      state.showtime = action.payload.showtime;
      state.selectedSeats = [];
    },
    toggleSeat: (state, action: PayloadAction<SelectedSeat>) => {
      const seat = action.payload;
      const exists = state.selectedSeats.find((s) => s.id === seat.id);
      if (exists) {
        state.selectedSeats = state.selectedSeats.filter((s) => s.id !== seat.id);
      } else {
        state.selectedSeats.push(seat);
      }
    },
    clearBooking: () => initialState,
  },
});

export const { setShowtime, toggleSeat, clearBooking } = bookingSlice.actions;
export default bookingSlice.reducer;

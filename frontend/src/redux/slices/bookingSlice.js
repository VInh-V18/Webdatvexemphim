import { createSlice } from '@reduxjs/toolkit';

// Holds the in-progress booking selection while the user moves through
// the Movie Detail -> Booking -> Payment flow.
const initialState = {
  showtimeId: null,
  movie: null,
  showtime: null,
  selectedSeats: [], // [{ id, seat_number, seat_type, price }]
};

const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    setShowtime: (state, action) => {
      state.showtimeId = action.payload.showtime.id;
      state.movie = action.payload.movie;
      state.showtime = action.payload.showtime;
      state.selectedSeats = [];
    },
    toggleSeat: (state, action) => {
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

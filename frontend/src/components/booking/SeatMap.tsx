import type { SeatWithStatus } from '../../types/models';

interface SeatMapProps {
  seats: SeatWithStatus[];
  // Only `id` is used for the selected-highlight check; the caller may
  // pass richer seat objects (e.g. the Redux booking slice's seat+price
  // shape) without needing to match SeatWithStatus exactly.
  selectedSeats: { id: number }[];
  onToggleSeat: (seat: SeatWithStatus) => void;
}

// Renders the cinema room's seat grid inside a dark theater-hall panel
// with a curved screen, mirroring real cinema booking UIs. Booked seats
// are disabled, selected seats are highlighted.
const SeatMap = ({ seats, selectedSeats, onToggleSeat }: SeatMapProps) => {
  const rows = seats.reduce<Record<string, SeatWithStatus[]>>((acc, seat) => {
    const rowLetter = seat.seat_number.match(/[A-Za-z]+/)?.[0] || '?';
    acc[rowLetter] = acc[rowLetter] || [];
    acc[rowLetter].push(seat);
    return acc;
  }, {});

  const isSelected = (seatId: number) => selectedSeats.some((s) => s.id === seatId);

  return (
    <div className="seat-theater">
      <div className="seat-screen" />
      <div className="seat-screen-label">MÀN HÌNH</div>

      {Object.entries(rows).map(([rowLetter, rowSeats]) => (
        <div key={rowLetter} className="d-flex align-items-center gap-2 mb-2">
          <span className="fw-bold text-secondary" style={{ width: 20 }}>{rowLetter}</span>
          <div className="d-flex gap-2 flex-wrap">
            {rowSeats.map((seat) => {
              const classNames = ['seat', seat.seat_type];
              if (seat.isBooked) classNames.push('booked');
              else if (isSelected(seat.id)) classNames.push('selected');

              return (
                <div
                  key={seat.id}
                  className={classNames.join(' ')}
                  onClick={() => !seat.isBooked && onToggleSeat(seat)}
                  title={`${seat.seat_number} (${seat.seat_type})`}
                >
                  {seat.seat_number}
                </div>
              );
            })}
          </div>
        </div>
      ))}

      <div className="d-flex gap-4 mt-4 flex-wrap small text-secondary">
        <span><span className="seat-legend-swatch" style={{ background: '#2b2b2b', border: '1px solid #555' }} /> Ghế thường</span>
        <span><span className="seat-legend-swatch" style={{ border: '1px solid #f0b90b' }} /> Ghế VIP</span>
        <span><span className="seat-legend-swatch" style={{ border: '1px solid #ff6f91' }} /> Ghế đôi</span>
        <span><span className="seat-legend-swatch" style={{ background: '#e71a0f' }} /> Đang chọn</span>
        <span><span className="seat-legend-swatch" style={{ background: '#444' }} /> Đã đặt</span>
      </div>
    </div>
  );
};

export default SeatMap;

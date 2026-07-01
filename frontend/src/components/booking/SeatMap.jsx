// Renders the cinema room's seat grid; booked seats are disabled,
// selected seats are highlighted. Grouped by row letter for a realistic layout.
const SeatMap = ({ seats, selectedSeats, onToggleSeat }) => {
  const rows = seats.reduce((acc, seat) => {
    const rowLetter = seat.seat_number.match(/[A-Za-z]+/)?.[0] || '?';
    acc[rowLetter] = acc[rowLetter] || [];
    acc[rowLetter].push(seat);
    return acc;
  }, {});

  const isSelected = (seatId) => selectedSeats.some((s) => s.id === seatId);

  return (
    <div>
      <div className="text-center mb-4">
        <div className="bg-secondary text-white py-1 rounded mb-3">MÀN HÌNH</div>
      </div>
      {Object.entries(rows).map(([rowLetter, rowSeats]) => (
        <div key={rowLetter} className="d-flex align-items-center gap-2 mb-2">
          <span className="fw-bold" style={{ width: 20 }}>{rowLetter}</span>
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

      <div className="d-flex gap-3 mt-4 flex-wrap">
        <span><span className="seat standard d-inline-block me-1" /> Ghế thường</span>
        <span><span className="seat vip d-inline-block me-1" /> Ghế VIP</span>
        <span><span className="seat couple d-inline-block me-1" /> Ghế đôi</span>
        <span><span className="seat selected d-inline-block me-1" /> Đang chọn</span>
        <span><span className="seat booked d-inline-block me-1" /> Đã đặt</span>
      </div>
    </div>
  );
};

export default SeatMap;

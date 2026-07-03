import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import showtimeService from '../services/showtimeService';
import SeatMap from '../components/booking/SeatMap';
import Loader from '../components/common/Loader';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { toggleSeat, type SelectedSeat } from '../redux/slices/bookingSlice';
import type { SeatWithStatus } from '../types/models';

const formatCurrency = (value: number | string) => Number(value).toLocaleString('vi-VN') + ' đ';

const BookingPage = () => {
  const { showtimeId, movie, showtime, selectedSeats } = useAppSelector((state) => state.booking);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [seats, setSeats] = useState<SeatWithStatus[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!showtimeId) {
      navigate('/movies');
      return;
    }
    showtimeService.getShowtimeSeats(showtimeId).then((res) => {
      setSeats(res.data.seats);
      setLoading(false);
    });
  }, [showtimeId, navigate]);

  const handleToggleSeat = (seat: SeatWithStatus) => {
    const selected: SelectedSeat = { ...seat, price: showtime?.price ?? 0 };
    dispatch(toggleSeat(selected));
  };

  const totalPrice = selectedSeats.reduce((sum, _s) => sum + Number(showtime?.price || 0), 0);

  const handleContinue = () => {
    if (selectedSeats.length === 0) {
      toast.warn('Vui lòng chọn ít nhất một ghế');
      return;
    }
    navigate('/payment');
  };

  if (loading) return <Loader />;

  return (
    <div className="container py-4">
      <h3 className="fw-bold mb-1">{movie?.title}</h3>
      <p className="text-muted mb-4">
        {showtime?.show_date} - {showtime?.show_time?.slice(0, 5)} | {showtime?.Room?.Cinema?.name} - {showtime?.Room?.name}
      </p>

      <div className="row">
        <div className="col-lg-8">
          <SeatMap seats={seats} selectedSeats={selectedSeats} onToggleSeat={handleToggleSeat} />
        </div>
        <div className="col-lg-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h6 className="fw-bold mb-3">Thông tin đặt vé</h6>
              <p className="mb-1">Ghế đã chọn:</p>
              <p className="fw-semibold">
                {selectedSeats.length ? selectedSeats.map((s) => s.seat_number).join(', ') : 'Chưa chọn ghế'}
              </p>
              <hr />
              <div className="d-flex justify-content-between fw-bold fs-5">
                <span>Tổng tiền</span>
                <span className="text-primary">{formatCurrency(totalPrice)}</span>
              </div>
              <button className="btn btn-primary w-100 mt-3" onClick={handleContinue}>
                Tiếp tục thanh toán
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;

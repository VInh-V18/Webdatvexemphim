import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import bookingService from '../services/bookingService';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { clearBooking } from '../redux/slices/bookingSlice';
import { getErrorMessage } from '../utils/getErrorMessage';

const formatCurrency = (value: number | string) => Number(value).toLocaleString('vi-VN') + ' đ';

// Simulated payment step - no real payment gateway is integrated.
// Submitting immediately marks the booking as "paid" on the backend.
const PaymentPage = () => {
  const { movie, showtime, selectedSeats } = useAppSelector((state) => state.booking);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [loading, setLoading] = useState(false);
  // Guards the redirect-on-empty-state effect below from firing after a
  // successful payment, since clearBooking() empties the same state we
  // use to detect an invalid/direct visit to this page.
  const paymentCompletedRef = useRef(false);

  useEffect(() => {
    if (!paymentCompletedRef.current && (!showtime || selectedSeats.length === 0)) {
      navigate('/movies');
    }
  }, [showtime, selectedSeats, navigate]);

  if (!showtime || selectedSeats.length === 0) return null;

  const totalPrice = selectedSeats.length * Number(showtime.price);

  const handlePay = async () => {
    setLoading(true);
    try {
      await bookingService.createBooking({
        showtimeId: showtime.id,
        seatIds: selectedSeats.map((s) => s.id),
      });
      toast.success('Thanh toán thành công! Vé đã được đặt.');
      paymentCompletedRef.current = true;
      dispatch(clearBooking());
      navigate('/bookings/history');
    } catch (err) {
      toast.error(getErrorMessage(err, 'Thanh toán thất bại'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4" style={{ maxWidth: 600 }}>
      <h3 className="fw-bold mb-4">Thanh toán</h3>

      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h6 className="fw-bold">{movie?.title}</h6>
          <p className="mb-1 text-muted">
            {showtime.show_date} - {showtime.show_time?.slice(0, 5)}
          </p>
          <p className="mb-1">Ghế: {selectedSeats.map((s) => s.seat_number).join(', ')}</p>
          <div className="d-flex justify-content-between fw-bold fs-5 mt-3">
            <span>Tổng cộng</span>
            <span className="text-primary">{formatCurrency(totalPrice)}</span>
          </div>
        </div>
      </div>

      <h6 className="fw-bold mb-2">Phương thức thanh toán (mô phỏng)</h6>
      <div className="list-group mb-4">
        {[
          { value: 'card', label: 'Thẻ tín dụng / ghi nợ', icon: 'bi-credit-card' },
          { value: 'ewallet', label: 'Ví điện tử (Momo/ZaloPay)', icon: 'bi-wallet2' },
          { value: 'banking', label: 'Chuyển khoản ngân hàng', icon: 'bi-bank' },
        ].map((method) => (
          <label key={method.value} className="list-group-item d-flex align-items-center gap-2">
            <input
              type="radio"
              className="form-check-input"
              checked={paymentMethod === method.value}
              onChange={() => setPaymentMethod(method.value)}
            />
            <i className={`bi ${method.icon}`} /> {method.label}
          </label>
        ))}
      </div>

      <button className="btn btn-primary w-100" onClick={handlePay} disabled={loading}>
        {loading ? 'Đang xử lý thanh toán...' : `Thanh toán ${formatCurrency(totalPrice)}`}
      </button>
    </div>
  );
};

export default PaymentPage;

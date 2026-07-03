import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import bookingService from '../services/bookingService';
import Loader from '../components/common/Loader';
import Pagination from '../components/common/Pagination';
import { getErrorMessage } from '../utils/getErrorMessage';
import type { Booking, BookingStatus } from '../types/models';

const formatCurrency = (value: number | string) => Number(value).toLocaleString('vi-VN') + ' đ';

const statusBadge: Record<BookingStatus, string> = {
  pending: 'bg-warning text-dark',
  paid: 'bg-success',
  cancelled: 'bg-secondary',
};

const statusLabel: Record<BookingStatus, string> = { pending: 'Chờ thanh toán', paid: 'Đã thanh toán', cancelled: 'Đã hủy' };

const BookingHistoryPage = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1 });
  const [loading, setLoading] = useState(true);

  const loadBookings = (page = 1) => {
    setLoading(true);
    bookingService
      .getMyBookings({ page, limit: 10 })
      .then((res) => {
        setBookings(res.items);
        setPagination({ page: res.pagination.page, totalPages: res.pagination.totalPages });
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const canCancel = (booking: Booking) => {
    if (booking.status !== 'paid') return false;
    const firstShowtime = booking.details?.[0]?.Showtime;
    if (!firstShowtime) return false;
    const showDateTime = new Date(`${firstShowtime.show_date}T${firstShowtime.show_time}`);
    return showDateTime > new Date();
  };

  const handleCancel = async (id: number) => {
    if (!window.confirm('Bạn có chắc muốn hủy vé này?')) return;
    try {
      await bookingService.cancelBooking(id);
      toast.success('Đã hủy vé thành công');
      loadBookings(pagination.page);
    } catch (err) {
      toast.error(getErrorMessage(err, 'Không thể hủy vé'));
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="container py-4">
      <h3 className="fw-bold mb-4">Lịch sử đặt vé</h3>

      {bookings.length === 0 && <p className="text-muted">Bạn chưa có vé nào.</p>}

      {bookings.map((booking) => {
        const firstDetail = booking.details?.[0];
        const showtime = firstDetail?.Showtime;
        return (
          <div className="card shadow-sm mb-3" key={booking.id}>
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <h6 className="fw-bold mb-1">{showtime?.Movie?.title || 'Phim'}</h6>
                  <p className="mb-1 small text-muted">
                    {showtime?.show_date} - {showtime?.show_time?.slice(0, 5)} | {showtime?.Room?.Cinema?.name}
                  </p>
                  <p className="mb-1 small">
                    Ghế: {booking.details?.map((d) => d.Seat?.seat_number).join(', ')}
                  </p>
                  <p className="mb-0 fw-semibold">{formatCurrency(booking.total_price)}</p>
                </div>
                <div className="text-end">
                  <span className={`badge ${statusBadge[booking.status]} mb-2`}>{statusLabel[booking.status]}</span>
                  <br />
                  {canCancel(booking) && (
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleCancel(booking.id)}>
                      Hủy vé
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}

      <Pagination page={pagination.page} totalPages={pagination.totalPages} onPageChange={loadBookings} />
    </div>
  );
};

export default BookingHistoryPage;

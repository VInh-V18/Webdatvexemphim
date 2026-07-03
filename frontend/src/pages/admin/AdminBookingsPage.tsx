import { useEffect, useState } from 'react';
import bookingService from '../../services/bookingService';
import DataTable from '../../components/admin/DataTable';
import Loader from '../../components/common/Loader';
import Pagination from '../../components/common/Pagination';
import type { Booking, BookingStatus } from '../../types/models';

const statusLabel: Record<BookingStatus, string> = { pending: 'Chờ thanh toán', paid: 'Đã thanh toán', cancelled: 'Đã hủy' };
const formatCurrency = (value: number | string) => Number(value).toLocaleString('vi-VN') + ' đ';

const AdminBookingsPage = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1 });
  const [status, setStatus] = useState<BookingStatus | ''>('');
  const [loading, setLoading] = useState(true);

  const loadBookings = (page = 1) => {
    setLoading(true);
    bookingService
      .getAllBookings({ page, limit: 10, status })
      .then((res) => {
        setBookings(res.items);
        setPagination({ page: res.pagination.page, totalPages: res.pagination.totalPages });
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadBookings();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);

  if (loading) return <Loader />;

  return (
    <div>
      <h3 className="fw-bold mb-3">Quản lý vé</h3>

      <select
        className="form-select mb-3"
        style={{ maxWidth: 250 }}
        value={status}
        onChange={(e) => setStatus(e.target.value as BookingStatus | '')}
      >
        <option value="">Tất cả trạng thái</option>
        <option value="paid">Đã thanh toán</option>
        <option value="pending">Chờ thanh toán</option>
        <option value="cancelled">Đã hủy</option>
      </select>

      <DataTable<Booking>
        columns={[
          { key: 'id', label: 'Mã vé' },
          { key: 'user_id', label: 'User ID' },
          {
            key: 'details',
            label: 'Số ghế',
            render: (row) => row.details?.map((d) => d.Seat?.seat_number).join(', '),
          },
          { key: 'total_price', label: 'Tổng tiền', render: (row) => formatCurrency(row.total_price) },
          {
            key: 'status',
            label: 'Trạng thái',
            render: (row) => <span className="badge bg-secondary">{statusLabel[row.status]}</span>,
          },
          { key: 'booking_date', label: 'Ngày đặt', render: (row) => new Date(row.booking_date).toLocaleString('vi-VN') },
        ]}
        rows={bookings}
      />
      <Pagination page={pagination.page} totalPages={pagination.totalPages} onPageChange={loadBookings} />
    </div>
  );
};

export default AdminBookingsPage;

import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import adminService from '../../services/adminService';
import DataTable from '../../components/admin/DataTable';
import Loader from '../../components/common/Loader';
import Pagination from '../../components/common/Pagination';
import { getErrorMessage } from '../../utils/getErrorMessage';
import type { Review } from '../../types/models';

const AdminReviewsPage = () => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1 });
  const [loading, setLoading] = useState(true);

  const loadReviews = (page = 1) => {
    setLoading(true);
    adminService
      .getAllReviews({ page, limit: 10 })
      .then((res) => {
        setReviews(res.items);
        setPagination({ page: res.pagination.page, totalPages: res.pagination.totalPages });
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => loadReviews(), []);

  const handleDelete = async (review: Review) => {
    if (!window.confirm('Xóa đánh giá này?')) return;
    try {
      await adminService.deleteReview(review.id);
      toast.success('Đã xóa đánh giá');
      loadReviews(pagination.page);
    } catch (err) {
      toast.error(getErrorMessage(err, 'Có lỗi xảy ra'));
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <h3 className="fw-bold mb-3">Quản lý đánh giá</h3>
      <DataTable<Review>
        columns={[
          { key: 'User', label: 'Người dùng', render: (row) => row.User?.fullname },
          { key: 'Movie', label: 'Phim', render: (row) => row.Movie?.title },
          { key: 'rating', label: 'Số sao', render: (row) => `${row.rating} ★` },
          { key: 'comment', label: 'Bình luận' },
        ]}
        rows={reviews}
        onDelete={handleDelete}
      />
      <Pagination page={pagination.page} totalPages={pagination.totalPages} onPageChange={loadReviews} />
    </div>
  );
};

export default AdminReviewsPage;

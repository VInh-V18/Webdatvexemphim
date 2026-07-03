import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import adminService from '../../services/adminService';
import DataTable from '../../components/admin/DataTable';
import Loader from '../../components/common/Loader';
import Pagination from '../../components/common/Pagination';
import { getErrorMessage } from '../../utils/getErrorMessage';
import type { Comment } from '../../types/models';

const AdminCommentsPage = () => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1 });
  const [loading, setLoading] = useState(true);

  const loadComments = (page = 1) => {
    setLoading(true);
    adminService
      .getAllComments({ page, limit: 10 })
      .then((res) => {
        setComments(res.items);
        setPagination({ page: res.pagination.page, totalPages: res.pagination.totalPages });
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => loadComments(), []);

  const handleDelete = async (comment: Comment) => {
    if (!window.confirm('Xóa bình luận này?')) return;
    try {
      await adminService.deleteComment(comment.id);
      toast.success('Đã xóa bình luận');
      loadComments(pagination.page);
    } catch (err) {
      toast.error(getErrorMessage(err, 'Có lỗi xảy ra'));
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <h3 className="fw-bold mb-3">Quản lý bình luận</h3>
      <DataTable<Comment>
        columns={[
          { key: 'User', label: 'Người dùng', render: (row) => row.User?.fullname },
          { key: 'content', label: 'Nội dung' },
          { key: 'created_at', label: 'Ngày đăng', render: (row) => (row.created_at ? new Date(row.created_at).toLocaleString('vi-VN') : '') },
        ]}
        rows={comments}
        onDelete={handleDelete}
      />
      <Pagination page={pagination.page} totalPages={pagination.totalPages} onPageChange={loadComments} />
    </div>
  );
};

export default AdminCommentsPage;

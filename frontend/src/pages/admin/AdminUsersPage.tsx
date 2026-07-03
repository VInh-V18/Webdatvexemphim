import { useEffect, useState, type FormEvent } from 'react';
import { toast } from 'react-toastify';
import adminService from '../../services/adminService';
import DataTable from '../../components/admin/DataTable';
import Modal from '../../components/common/Modal';
import Loader from '../../components/common/Loader';
import Pagination from '../../components/common/Pagination';
import useDebounce from '../../hooks/useDebounce';
import { getErrorMessage } from '../../utils/getErrorMessage';
import type { User, UserRole } from '../../types/models';

const AdminUsersPage = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search);
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [role, setRole] = useState<UserRole>('user');

  const loadUsers = (page = 1) => {
    setLoading(true);
    adminService
      .getUsers({ page, limit: 10, search: debouncedSearch })
      .then((res) => {
        setUsers(res.items);
        setPagination({ page: res.pagination.page, totalPages: res.pagination.totalPages });
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadUsers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch]);

  const openEdit = (user: User) => {
    setEditingUser(user);
    setRole(user.role);
    setShowModal(true);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingUser) return;
    try {
      await adminService.updateUser(editingUser.id, { role });
      toast.success('Cập nhật quyền thành công');
      setShowModal(false);
      loadUsers(pagination.page);
    } catch (err) {
      toast.error(getErrorMessage(err, 'Có lỗi xảy ra'));
    }
  };

  const handleDelete = async (user: User) => {
    if (!window.confirm(`Xóa người dùng "${user.fullname}"?`)) return;
    try {
      await adminService.deleteUser(user.id);
      toast.success('Đã xóa người dùng');
      loadUsers(pagination.page);
    } catch (err) {
      toast.error(getErrorMessage(err, 'Có lỗi xảy ra'));
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <h3 className="fw-bold mb-3">Quản lý người dùng</h3>

      <input
        className="form-control mb-3"
        placeholder="Tìm theo tên hoặc email..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ maxWidth: 300 }}
      />

      <DataTable<User>
        columns={[
          { key: 'fullname', label: 'Họ tên' },
          { key: 'email', label: 'Email' },
          { key: 'phone', label: 'SĐT' },
          { key: 'role', label: 'Quyền', render: (row) => <span className="badge bg-primary">{row.role}</span> },
        ]}
        rows={users}
        onEdit={openEdit}
        onDelete={handleDelete}
      />
      <Pagination page={pagination.page} totalPages={pagination.totalPages} onPageChange={loadUsers} />

      <Modal show={showModal} title={`Phân quyền: ${editingUser?.fullname}`} onClose={() => setShowModal(false)}>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Quyền</label>
            <select className="form-select" value={role} onChange={(e) => setRole(e.target.value as UserRole)}>
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <button type="submit" className="btn btn-primary w-100">Lưu</button>
        </form>
      </Modal>
    </div>
  );
};

export default AdminUsersPage;

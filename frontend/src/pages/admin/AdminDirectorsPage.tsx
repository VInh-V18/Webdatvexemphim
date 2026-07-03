import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { toast } from 'react-toastify';
import adminService from '../../services/adminService';
import DataTable from '../../components/admin/DataTable';
import Modal from '../../components/common/Modal';
import Loader from '../../components/common/Loader';
import Pagination from '../../components/common/Pagination';
import { placeholderImage } from '../../utils/placeholder';
import { getErrorMessage } from '../../utils/getErrorMessage';
import type { Director } from '../../types/models';

const uploadsUrl = import.meta.env.VITE_UPLOADS_URL || 'http://localhost:5000';
const emptyForm = { name: '', bio: '' };

const AdminDirectorsPage = () => {
  const [directors, setDirectors] = useState<Director[]>([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [photoFile, setPhotoFile] = useState<File | null>(null);

  const loadDirectors = (page = 1) => {
    setLoading(true);
    adminService
      .getDirectors({ page, limit: 10 })
      .then((res) => {
        setDirectors(res.items);
        setPagination({ page: res.pagination.page, totalPages: res.pagination.totalPages });
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => loadDirectors(), []);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setPhotoFile(null);
    setShowModal(true);
  };

  const openEdit = (director: Director) => {
    setEditingId(director.id);
    setForm({ name: director.name, bio: director.bio || '' });
    setPhotoFile(null);
    setShowModal(true);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim()) {
      toast.error('Tên đạo diễn không được để trống');
      return;
    }
    const formData = new FormData();
    formData.append('name', form.name);
    formData.append('bio', form.bio);
    if (photoFile) formData.append('photo', photoFile);

    try {
      if (editingId) {
        await adminService.updateDirector(editingId, formData);
        toast.success('Cập nhật thành công');
      } else {
        await adminService.createDirector(formData);
        toast.success('Thêm đạo diễn thành công');
      }
      setShowModal(false);
      loadDirectors(pagination.page);
    } catch (err) {
      toast.error(getErrorMessage(err, 'Có lỗi xảy ra'));
    }
  };

  const handleDelete = async (director: Director) => {
    if (!window.confirm(`Xóa đạo diễn "${director.name}"?`)) return;
    try {
      await adminService.deleteDirector(director.id);
      toast.success('Đã xóa');
      loadDirectors(pagination.page);
    } catch (err) {
      toast.error(getErrorMessage(err, 'Có lỗi xảy ra'));
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <div className="d-flex justify-content-between mb-3">
        <h3 className="fw-bold">Quản lý đạo diễn</h3>
        <button className="btn btn-primary" onClick={openCreate}>
          <i className="bi bi-plus-lg me-1" /> Thêm đạo diễn
        </button>
      </div>

      <DataTable<Director>
        columns={[
          {
            key: 'photo',
            label: 'Ảnh',
            render: (row) => (
              <img
                src={row.photo ? `${uploadsUrl}${row.photo}` : placeholderImage(50, 50)}
                alt={row.name}
                style={{ width: 50, height: 50, objectFit: 'cover', borderRadius: 6 }}
              />
            ),
          },
          { key: 'name', label: 'Tên' },
          { key: 'bio', label: 'Tiểu sử' },
        ]}
        rows={directors}
        onEdit={openEdit}
        onDelete={handleDelete}
      />
      <Pagination page={pagination.page} totalPages={pagination.totalPages} onPageChange={loadDirectors} />

      <Modal show={showModal} title={editingId ? 'Sửa đạo diễn' : 'Thêm đạo diễn'} onClose={() => setShowModal(false)}>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Tên đạo diễn</label>
            <input className="form-control" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="mb-3">
            <label className="form-label">Tiểu sử</label>
            <textarea className="form-control" rows={2} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} />
          </div>
          <div className="mb-3">
            <label className="form-label">Ảnh đại diện</label>
            <input
              type="file"
              className="form-control"
              accept="image/*"
              onChange={(e: ChangeEvent<HTMLInputElement>) => setPhotoFile(e.target.files?.[0] ?? null)}
            />
          </div>
          <button type="submit" className="btn btn-primary w-100">Lưu</button>
        </form>
      </Modal>
    </div>
  );
};

export default AdminDirectorsPage;

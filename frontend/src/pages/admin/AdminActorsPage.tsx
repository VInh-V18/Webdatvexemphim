import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { toast } from 'react-toastify';
import adminService from '../../services/adminService';
import DataTable from '../../components/admin/DataTable';
import Modal from '../../components/common/Modal';
import Loader from '../../components/common/Loader';
import Pagination from '../../components/common/Pagination';
import { placeholderImage } from '../../utils/placeholder';
import { getErrorMessage } from '../../utils/getErrorMessage';
import type { Actor } from '../../types/models';

const uploadsUrl = import.meta.env.VITE_UPLOADS_URL || 'http://localhost:5000';
const emptyForm = { name: '', bio: '' };

const AdminActorsPage = () => {
  const [actors, setActors] = useState<Actor[]>([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [photoFile, setPhotoFile] = useState<File | null>(null);

  const loadActors = (page = 1) => {
    setLoading(true);
    adminService
      .getActors({ page, limit: 10 })
      .then((res) => {
        setActors(res.items);
        setPagination({ page: res.pagination.page, totalPages: res.pagination.totalPages });
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => loadActors(), []);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setPhotoFile(null);
    setShowModal(true);
  };

  const openEdit = (actor: Actor) => {
    setEditingId(actor.id);
    setForm({ name: actor.name, bio: actor.bio || '' });
    setPhotoFile(null);
    setShowModal(true);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim()) {
      toast.error('Tên diễn viên không được để trống');
      return;
    }
    const formData = new FormData();
    formData.append('name', form.name);
    formData.append('bio', form.bio);
    if (photoFile) formData.append('photo', photoFile);

    try {
      if (editingId) {
        await adminService.updateActor(editingId, formData);
        toast.success('Cập nhật thành công');
      } else {
        await adminService.createActor(formData);
        toast.success('Thêm diễn viên thành công');
      }
      setShowModal(false);
      loadActors(pagination.page);
    } catch (err) {
      toast.error(getErrorMessage(err, 'Có lỗi xảy ra'));
    }
  };

  const handleDelete = async (actor: Actor) => {
    if (!window.confirm(`Xóa diễn viên "${actor.name}"?`)) return;
    try {
      await adminService.deleteActor(actor.id);
      toast.success('Đã xóa');
      loadActors(pagination.page);
    } catch (err) {
      toast.error(getErrorMessage(err, 'Có lỗi xảy ra'));
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <div className="d-flex justify-content-between mb-3">
        <h3 className="fw-bold">Quản lý diễn viên</h3>
        <button className="btn btn-primary" onClick={openCreate}>
          <i className="bi bi-plus-lg me-1" /> Thêm diễn viên
        </button>
      </div>

      <DataTable<Actor>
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
        rows={actors}
        onEdit={openEdit}
        onDelete={handleDelete}
      />
      <Pagination page={pagination.page} totalPages={pagination.totalPages} onPageChange={loadActors} />

      <Modal show={showModal} title={editingId ? 'Sửa diễn viên' : 'Thêm diễn viên'} onClose={() => setShowModal(false)}>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Tên diễn viên</label>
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

export default AdminActorsPage;

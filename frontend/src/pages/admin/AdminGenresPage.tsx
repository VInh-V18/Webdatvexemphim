import { useEffect, useState, type FormEvent } from 'react';
import { toast } from 'react-toastify';
import adminService from '../../services/adminService';
import DataTable from '../../components/admin/DataTable';
import Modal from '../../components/common/Modal';
import Loader from '../../components/common/Loader';
import { getErrorMessage } from '../../utils/getErrorMessage';
import type { Genre } from '../../types/models';

const emptyForm = { name: '' };

const AdminGenresPage = () => {
  const [genres, setGenres] = useState<Genre[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);

  const loadGenres = () => {
    setLoading(true);
    adminService.getGenres().then((res) => setGenres(res.data)).finally(() => setLoading(false));
  };

  useEffect(loadGenres, []);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEdit = (genre: Genre) => {
    setEditingId(genre.id);
    setForm({ name: genre.name });
    setShowModal(true);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim()) {
      toast.error('Tên thể loại không được để trống');
      return;
    }
    try {
      if (editingId) {
        await adminService.updateGenre(editingId, form);
        toast.success('Cập nhật thành công');
      } else {
        await adminService.createGenre(form);
        toast.success('Thêm thể loại thành công');
      }
      setShowModal(false);
      loadGenres();
    } catch (err) {
      toast.error(getErrorMessage(err, 'Có lỗi xảy ra'));
    }
  };

  const handleDelete = async (genre: Genre) => {
    if (!window.confirm(`Xóa thể loại "${genre.name}"?`)) return;
    try {
      await adminService.deleteGenre(genre.id);
      toast.success('Đã xóa');
      loadGenres();
    } catch (err) {
      toast.error(getErrorMessage(err, 'Có lỗi xảy ra'));
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <div className="d-flex justify-content-between mb-3">
        <h3 className="fw-bold">Quản lý thể loại</h3>
        <button className="btn btn-primary" onClick={openCreate}>
          <i className="bi bi-plus-lg me-1" /> Thêm thể loại
        </button>
      </div>

      <DataTable<Genre>
        columns={[{ key: 'id', label: 'ID' }, { key: 'name', label: 'Tên thể loại' }]}
        rows={genres}
        onEdit={openEdit}
        onDelete={handleDelete}
      />

      <Modal show={showModal} title={editingId ? 'Sửa thể loại' : 'Thêm thể loại'} onClose={() => setShowModal(false)}>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Tên thể loại</label>
            <input className="form-control" value={form.name} onChange={(e) => setForm({ name: e.target.value })} />
          </div>
          <button type="submit" className="btn btn-primary w-100">Lưu</button>
        </form>
      </Modal>
    </div>
  );
};

export default AdminGenresPage;

import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { toast } from 'react-toastify';
import cinemaService from '../../services/cinemaService';
import DataTable from '../../components/admin/DataTable';
import Modal from '../../components/common/Modal';
import Loader from '../../components/common/Loader';
import { getErrorMessage } from '../../utils/getErrorMessage';
import type { Cinema } from '../../types/models';

const emptyForm = { name: '', address: '', hotline: '' };

const AdminCinemasPage = () => {
  const [cinemas, setCinemas] = useState<Cinema[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [imageFile, setImageFile] = useState<File | null>(null);

  const loadCinemas = () => {
    setLoading(true);
    cinemaService.getCinemas().then((res) => setCinemas(res.data)).finally(() => setLoading(false));
  };

  useEffect(loadCinemas, []);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setImageFile(null);
    setShowModal(true);
  };

  const openEdit = (cinema: Cinema) => {
    setEditingId(cinema.id);
    setForm({ name: cinema.name, address: cinema.address, hotline: cinema.hotline || '' });
    setImageFile(null);
    setShowModal(true);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim() || !form.address.trim()) {
      toast.error('Vui lòng nhập đầy đủ tên và địa chỉ rạp');
      return;
    }
    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => formData.append(key, value));
    if (imageFile) formData.append('image', imageFile);

    try {
      if (editingId) {
        await cinemaService.updateCinema(editingId, formData);
        toast.success('Cập nhật thành công');
      } else {
        await cinemaService.createCinema(formData);
        toast.success('Thêm rạp thành công');
      }
      setShowModal(false);
      loadCinemas();
    } catch (err) {
      toast.error(getErrorMessage(err, 'Có lỗi xảy ra'));
    }
  };

  const handleDelete = async (cinema: Cinema) => {
    if (!window.confirm(`Xóa rạp "${cinema.name}"?`)) return;
    try {
      await cinemaService.deleteCinema(cinema.id);
      toast.success('Đã xóa');
      loadCinemas();
    } catch (err) {
      toast.error(getErrorMessage(err, 'Có lỗi xảy ra'));
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <div className="d-flex justify-content-between mb-3">
        <h3 className="fw-bold">Quản lý rạp chiếu</h3>
        <button className="btn btn-primary" onClick={openCreate}>
          <i className="bi bi-plus-lg me-1" /> Thêm rạp
        </button>
      </div>

      <DataTable<Cinema>
        columns={[
          { key: 'name', label: 'Tên rạp' },
          { key: 'address', label: 'Địa chỉ' },
          { key: 'hotline', label: 'Hotline' },
          { key: 'Rooms', label: 'Số phòng', render: (row) => row.Rooms?.length || 0 },
        ]}
        rows={cinemas}
        onEdit={openEdit}
        onDelete={handleDelete}
      />

      <Modal show={showModal} title={editingId ? 'Sửa rạp chiếu' : 'Thêm rạp chiếu'} onClose={() => setShowModal(false)}>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Tên rạp</label>
            <input className="form-control" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="mb-3">
            <label className="form-label">Địa chỉ</label>
            <input className="form-control" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
          </div>
          <div className="mb-3">
            <label className="form-label">Hotline</label>
            <input className="form-control" value={form.hotline} onChange={(e) => setForm({ ...form, hotline: e.target.value })} />
          </div>
          <div className="mb-3">
            <label className="form-label">Hình ảnh</label>
            <input
              type="file"
              className="form-control"
              accept="image/*"
              onChange={(e: ChangeEvent<HTMLInputElement>) => setImageFile(e.target.files?.[0] ?? null)}
            />
          </div>
          <button type="submit" className="btn btn-primary w-100">Lưu</button>
        </form>
      </Modal>
    </div>
  );
};

export default AdminCinemasPage;

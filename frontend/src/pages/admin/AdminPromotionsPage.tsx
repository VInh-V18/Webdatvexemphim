import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { toast } from 'react-toastify';
import adminService from '../../services/adminService';
import DataTable from '../../components/admin/DataTable';
import Modal from '../../components/common/Modal';
import Loader from '../../components/common/Loader';
import { getErrorMessage } from '../../utils/getErrorMessage';
import type { Promotion } from '../../types/models';

interface PromotionFormState {
  title: string;
  description: string;
  discount: number | string;
  start_date: string;
  end_date: string;
  is_active: boolean;
}

const emptyForm: PromotionFormState = { title: '', description: '', discount: 10, start_date: '', end_date: '', is_active: true };

const AdminPromotionsPage = () => {
  const [promotions, setPromotions] = useState<Promotion[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<PromotionFormState>(emptyForm);
  const [imageFile, setImageFile] = useState<File | null>(null);

  const loadPromotions = () => {
    setLoading(true);
    adminService.getPromotions(true).then((res) => setPromotions(res.data)).finally(() => setLoading(false));
  };

  useEffect(loadPromotions, []);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setImageFile(null);
    setShowModal(true);
  };

  const openEdit = (promo: Promotion) => {
    setEditingId(promo.id);
    setForm({
      title: promo.title,
      description: promo.description || '',
      discount: promo.discount,
      start_date: promo.start_date || '',
      end_date: promo.end_date || '',
      is_active: promo.is_active,
    });
    setImageFile(null);
    setShowModal(true);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.title.trim()) {
      toast.error('Vui lòng nhập tiêu đề khuyến mãi');
      return;
    }
    const formData = new FormData();
    (Object.entries(form) as [keyof PromotionFormState, PromotionFormState[keyof PromotionFormState]][]).forEach(([key, value]) => {
      formData.append(key, String(value));
    });
    if (imageFile) formData.append('image', imageFile);

    try {
      if (editingId) {
        await adminService.updatePromotion(editingId, formData);
        toast.success('Cập nhật thành công');
      } else {
        await adminService.createPromotion(formData);
        toast.success('Thêm khuyến mãi thành công');
      }
      setShowModal(false);
      loadPromotions();
    } catch (err) {
      toast.error(getErrorMessage(err, 'Có lỗi xảy ra'));
    }
  };

  const handleDelete = async (promo: Promotion) => {
    if (!window.confirm(`Xóa khuyến mãi "${promo.title}"?`)) return;
    try {
      await adminService.deletePromotion(promo.id);
      toast.success('Đã xóa');
      loadPromotions();
    } catch (err) {
      toast.error(getErrorMessage(err, 'Có lỗi xảy ra'));
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <div className="d-flex justify-content-between mb-3">
        <h3 className="fw-bold">Quản lý khuyến mãi</h3>
        <button className="btn btn-primary" onClick={openCreate}>
          <i className="bi bi-plus-lg me-1" /> Thêm khuyến mãi
        </button>
      </div>

      <DataTable<Promotion>
        columns={[
          { key: 'title', label: 'Tiêu đề' },
          { key: 'discount', label: 'Giảm giá', render: (row) => `${row.discount}%` },
          { key: 'start_date', label: 'Bắt đầu' },
          { key: 'end_date', label: 'Kết thúc' },
          { key: 'is_active', label: 'Trạng thái', render: (row) => (row.is_active ? 'Đang hoạt động' : 'Tạm dừng') },
        ]}
        rows={promotions}
        onEdit={openEdit}
        onDelete={handleDelete}
      />

      <Modal show={showModal} title={editingId ? 'Sửa khuyến mãi' : 'Thêm khuyến mãi'} onClose={() => setShowModal(false)}>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Tiêu đề</label>
            <input className="form-control" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          </div>
          <div className="mb-3">
            <label className="form-label">Mô tả</label>
            <textarea className="form-control" rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>
          <div className="mb-3">
            <label className="form-label">Phần trăm giảm giá</label>
            <input
              type="number"
              min={0}
              max={100}
              className="form-control"
              value={form.discount}
              onChange={(e) => setForm({ ...form, discount: e.target.value })}
            />
          </div>
          <div className="row">
            <div className="col-6 mb-3">
              <label className="form-label">Ngày bắt đầu</label>
              <input type="date" className="form-control" value={form.start_date} onChange={(e) => setForm({ ...form, start_date: e.target.value })} />
            </div>
            <div className="col-6 mb-3">
              <label className="form-label">Ngày kết thúc</label>
              <input type="date" className="form-control" value={form.end_date} onChange={(e) => setForm({ ...form, end_date: e.target.value })} />
            </div>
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
          <div className="form-check mb-3">
            <input type="checkbox" className="form-check-input" checked={form.is_active} onChange={(e) => setForm({ ...form, is_active: e.target.checked })} />
            <label className="form-check-label">Đang hoạt động</label>
          </div>
          <button type="submit" className="btn btn-primary w-100">Lưu</button>
        </form>
      </Modal>
    </div>
  );
};

export default AdminPromotionsPage;

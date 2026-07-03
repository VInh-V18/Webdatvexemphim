import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { toast } from 'react-toastify';
import adminService from '../../services/adminService';
import DataTable from '../../components/admin/DataTable';
import Modal from '../../components/common/Modal';
import Loader from '../../components/common/Loader';
import { getErrorMessage } from '../../utils/getErrorMessage';
import type { Banner } from '../../types/models';

const uploadsUrl = import.meta.env.VITE_UPLOADS_URL || 'http://localhost:5000';

interface BannerFormState {
  title: string;
  link: string;
  is_active: boolean;
}

const emptyForm: BannerFormState = { title: '', link: '', is_active: true };

const AdminBannersPage = () => {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<BannerFormState>(emptyForm);
  const [imageFile, setImageFile] = useState<File | null>(null);

  const loadBanners = () => {
    setLoading(true);
    adminService.getBanners(true).then((res) => setBanners(res.data)).finally(() => setLoading(false));
  };

  useEffect(loadBanners, []);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setImageFile(null);
    setShowModal(true);
  };

  const openEdit = (banner: Banner) => {
    setEditingId(banner.id);
    setForm({ title: banner.title || '', link: banner.link || '', is_active: banner.is_active });
    setImageFile(null);
    setShowModal(true);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingId && !imageFile) {
      toast.error('Vui lòng chọn hình ảnh banner');
      return;
    }
    const formData = new FormData();
    (Object.entries(form) as [keyof BannerFormState, BannerFormState[keyof BannerFormState]][]).forEach(([key, value]) => {
      formData.append(key, String(value));
    });
    if (imageFile) formData.append('image', imageFile);

    try {
      if (editingId) {
        await adminService.updateBanner(editingId, formData);
        toast.success('Cập nhật thành công');
      } else {
        await adminService.createBanner(formData);
        toast.success('Thêm banner thành công');
      }
      setShowModal(false);
      loadBanners();
    } catch (err) {
      toast.error(getErrorMessage(err, 'Có lỗi xảy ra'));
    }
  };

  const handleDelete = async (banner: Banner) => {
    if (!window.confirm('Xóa banner này?')) return;
    try {
      await adminService.deleteBanner(banner.id);
      toast.success('Đã xóa');
      loadBanners();
    } catch (err) {
      toast.error(getErrorMessage(err, 'Có lỗi xảy ra'));
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <div className="d-flex justify-content-between mb-3">
        <h3 className="fw-bold">Quản lý banner</h3>
        <button className="btn btn-primary" onClick={openCreate}>
          <i className="bi bi-plus-lg me-1" /> Thêm banner
        </button>
      </div>

      <DataTable<Banner>
        columns={[
          {
            key: 'image',
            label: 'Ảnh',
            render: (row) => <img src={`${uploadsUrl}${row.image}`} alt={row.title ?? ''} style={{ width: 100, height: 50, objectFit: 'cover', borderRadius: 4 }} />,
          },
          { key: 'title', label: 'Tiêu đề' },
          { key: 'is_active', label: 'Trạng thái', render: (row) => (row.is_active ? 'Hiển thị' : 'Ẩn') },
        ]}
        rows={banners}
        onEdit={openEdit}
        onDelete={handleDelete}
      />

      <Modal show={showModal} title={editingId ? 'Sửa banner' : 'Thêm banner'} onClose={() => setShowModal(false)}>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Tiêu đề</label>
            <input className="form-control" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          </div>
          <div className="mb-3">
            <label className="form-label">Liên kết</label>
            <input className="form-control" value={form.link} onChange={(e) => setForm({ ...form, link: e.target.value })} />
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
            <label className="form-check-label">Hiển thị</label>
          </div>
          <button type="submit" className="btn btn-primary w-100">Lưu</button>
        </form>
      </Modal>
    </div>
  );
};

export default AdminBannersPage;

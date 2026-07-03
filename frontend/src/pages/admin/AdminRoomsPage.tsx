import { useEffect, useState, type FormEvent } from 'react';
import { toast } from 'react-toastify';
import adminService, { type RoomPayload } from '../../services/adminService';
import cinemaService from '../../services/cinemaService';
import DataTable from '../../components/admin/DataTable';
import Modal from '../../components/common/Modal';
import Loader from '../../components/common/Loader';
import { getErrorMessage } from '../../utils/getErrorMessage';
import type { Cinema, Room } from '../../types/models';

const emptyForm: RoomPayload = { cinema_id: '', name: '', rows: 5, seatsPerRow: 8 };

const AdminRoomsPage = () => {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [cinemas, setCinemas] = useState<Cinema[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState<RoomPayload>(emptyForm);

  const loadData = () => {
    setLoading(true);
    Promise.all([adminService.getRooms(), cinemaService.getCinemas()])
      .then(([roomRes, cinemaRes]) => {
        setRooms(roomRes.data);
        setCinemas(cinemaRes.data);
      })
      .finally(() => setLoading(false));
  };

  useEffect(loadData, []);

  const openCreate = () => {
    setForm({ ...emptyForm, cinema_id: cinemas[0]?.id || '' });
    setShowModal(true);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.cinema_id || !form.name.trim()) {
      toast.error('Vui lòng chọn rạp và nhập tên phòng');
      return;
    }
    try {
      await adminService.createRoom(form);
      toast.success('Thêm phòng chiếu thành công (ghế đã được tự động tạo)');
      setShowModal(false);
      loadData();
    } catch (err) {
      toast.error(getErrorMessage(err, 'Có lỗi xảy ra'));
    }
  };

  const handleDelete = async (room: Room) => {
    if (!window.confirm(`Xóa phòng "${room.name}"?`)) return;
    try {
      await adminService.deleteRoom(room.id);
      toast.success('Đã xóa');
      loadData();
    } catch (err) {
      toast.error(getErrorMessage(err, 'Có lỗi xảy ra'));
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <div className="d-flex justify-content-between mb-3">
        <h3 className="fw-bold">Quản lý phòng chiếu</h3>
        <button className="btn btn-primary" onClick={openCreate}>
          <i className="bi bi-plus-lg me-1" /> Thêm phòng
        </button>
      </div>

      <DataTable<Room>
        columns={[
          { key: 'name', label: 'Tên phòng' },
          { key: 'Cinema', label: 'Rạp', render: (row) => row.Cinema?.name },
          { key: 'total_seats', label: 'Tổng số ghế' },
        ]}
        rows={rooms}
        onDelete={handleDelete}
      />

      <Modal show={showModal} title="Thêm phòng chiếu" onClose={() => setShowModal(false)}>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Rạp chiếu</label>
            <select className="form-select" value={form.cinema_id} onChange={(e) => setForm({ ...form, cinema_id: e.target.value })}>
              {cinemas.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
          <div className="mb-3">
            <label className="form-label">Tên phòng</label>
            <input className="form-control" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="row">
            <div className="col-6 mb-3">
              <label className="form-label">Số hàng ghế</label>
              <input
                type="number"
                min={1}
                max={26}
                className="form-control"
                value={form.rows}
                onChange={(e) => setForm({ ...form, rows: Number(e.target.value) })}
              />
            </div>
            <div className="col-6 mb-3">
              <label className="form-label">Số ghế mỗi hàng</label>
              <input
                type="number"
                min={1}
                className="form-control"
                value={form.seatsPerRow}
                onChange={(e) => setForm({ ...form, seatsPerRow: Number(e.target.value) })}
              />
            </div>
          </div>
          <button type="submit" className="btn btn-primary w-100">Lưu</button>
        </form>
      </Modal>
    </div>
  );
};

export default AdminRoomsPage;

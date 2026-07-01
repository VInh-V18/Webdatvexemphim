import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import adminService from '../../services/adminService';
import DataTable from '../../components/admin/DataTable';
import Modal from '../../components/common/Modal';
import Loader from '../../components/common/Loader';

const emptyForm = { seat_number: '', seat_type: 'standard' };

const AdminSeatsPage = () => {
  const [rooms, setRooms] = useState([]);
  const [roomId, setRoomId] = useState('');
  const [seats, setSeats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    adminService.getRooms().then((res) => {
      setRooms(res.data);
      if (res.data.length > 0) setRoomId(res.data[0].id);
      else setLoading(false);
    });
  }, []);

  const loadSeats = (id) => {
    if (!id) return;
    setLoading(true);
    adminService.getSeats(id).then((res) => setSeats(res.data)).finally(() => setLoading(false));
  };

  useEffect(() => {
    if (roomId) loadSeats(roomId);
  }, [roomId]);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEdit = (seat) => {
    setEditingId(seat.id);
    setForm({ seat_number: seat.seat_number, seat_type: seat.seat_type });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.seat_number.trim()) {
      toast.error('Vui lòng nhập số ghế');
      return;
    }
    try {
      if (editingId) {
        await adminService.updateSeat(editingId, form);
        toast.success('Cập nhật thành công');
      } else {
        await adminService.createSeat({ ...form, room_id: roomId });
        toast.success('Thêm ghế thành công');
      }
      setShowModal(false);
      loadSeats(roomId);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Có lỗi xảy ra');
    }
  };

  const handleDelete = async (seat) => {
    if (!window.confirm(`Xóa ghế "${seat.seat_number}"?`)) return;
    try {
      await adminService.deleteSeat(seat.id);
      toast.success('Đã xóa');
      loadSeats(roomId);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Có lỗi xảy ra');
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between mb-3">
        <h3 className="fw-bold">Quản lý ghế</h3>
        <button className="btn btn-primary" onClick={openCreate} disabled={!roomId}>
          <i className="bi bi-plus-lg me-1" /> Thêm ghế
        </button>
      </div>

      <div className="mb-3" style={{ maxWidth: 300 }}>
        <label className="form-label">Chọn phòng chiếu</label>
        <select className="form-select" value={roomId} onChange={(e) => setRoomId(e.target.value)}>
          {rooms.map((r) => (
            <option key={r.id} value={r.id}>{r.Cinema?.name} - {r.name}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <DataTable
          columns={[
            { key: 'seat_number', label: 'Số ghế' },
            { key: 'seat_type', label: 'Loại ghế' },
          ]}
          rows={seats}
          onEdit={openEdit}
          onDelete={handleDelete}
        />
      )}

      <Modal show={showModal} title={editingId ? 'Sửa ghế' : 'Thêm ghế'} onClose={() => setShowModal(false)}>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Số ghế (VD: A1)</label>
            <input className="form-control" value={form.seat_number} onChange={(e) => setForm({ ...form, seat_number: e.target.value })} />
          </div>
          <div className="mb-3">
            <label className="form-label">Loại ghế</label>
            <select className="form-select" value={form.seat_type} onChange={(e) => setForm({ ...form, seat_type: e.target.value })}>
              <option value="standard">Ghế thường</option>
              <option value="vip">Ghế VIP</option>
              <option value="couple">Ghế đôi</option>
            </select>
          </div>
          <button type="submit" className="btn btn-primary w-100">Lưu</button>
        </form>
      </Modal>
    </div>
  );
};

export default AdminSeatsPage;

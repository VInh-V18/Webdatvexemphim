import { useEffect, useState, type FormEvent } from 'react';
import { toast } from 'react-toastify';
import adminService from '../../services/adminService';
import movieService from '../../services/movieService';
import type { ShowtimePayload } from '../../services/showtimeService';
import DataTable from '../../components/admin/DataTable';
import Modal from '../../components/common/Modal';
import Loader from '../../components/common/Loader';
import { getErrorMessage } from '../../utils/getErrorMessage';
import type { Movie, Room, Showtime } from '../../types/models';

const emptyForm: ShowtimePayload = { movie_id: '', room_id: '', show_date: '', show_time: '', price: 90000 };

const AdminShowtimesPage = () => {
  const [showtimes, setShowtimes] = useState<Showtime[]>([]);
  const [movies, setMovies] = useState<Movie[]>([]);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<ShowtimePayload>(emptyForm);

  const loadData = () => {
    setLoading(true);
    Promise.all([adminService.getShowtimes(), movieService.getMovies({ limit: 100 }), adminService.getRooms()])
      .then(([showtimeRes, movieRes, roomRes]) => {
        setShowtimes(showtimeRes.data);
        setMovies(movieRes.items);
        setRooms(roomRes.data);
      })
      .finally(() => setLoading(false));
  };

  useEffect(loadData, []);

  const openCreate = () => {
    setEditingId(null);
    setForm({ ...emptyForm, movie_id: movies[0]?.id || '', room_id: rooms[0]?.id || '' });
    setShowModal(true);
  };

  const openEdit = (showtime: Showtime) => {
    setEditingId(showtime.id);
    setForm({
      movie_id: showtime.movie_id,
      room_id: showtime.room_id,
      show_date: showtime.show_date,
      show_time: showtime.show_time?.slice(0, 5),
      price: showtime.price,
    });
    setShowModal(true);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.movie_id || !form.room_id || !form.show_date || !form.show_time) {
      toast.error('Vui lòng điền đầy đủ thông tin');
      return;
    }
    try {
      if (editingId) {
        await adminService.updateShowtime(editingId, form);
        toast.success('Cập nhật thành công');
      } else {
        await adminService.createShowtime(form);
        toast.success('Thêm suất chiếu thành công');
      }
      setShowModal(false);
      loadData();
    } catch (err) {
      toast.error(getErrorMessage(err, 'Có lỗi xảy ra'));
    }
  };

  const handleDelete = async (showtime: Showtime) => {
    if (!window.confirm('Xóa suất chiếu này?')) return;
    try {
      await adminService.deleteShowtime(showtime.id);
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
        <h3 className="fw-bold">Quản lý suất chiếu</h3>
        <button className="btn btn-primary" onClick={openCreate}>
          <i className="bi bi-plus-lg me-1" /> Thêm suất chiếu
        </button>
      </div>

      <DataTable<Showtime>
        columns={[
          { key: 'Movie', label: 'Phim', render: (row) => row.Movie?.title },
          { key: 'Room', label: 'Phòng', render: (row) => `${row.Room?.Cinema?.name} - ${row.Room?.name}` },
          { key: 'show_date', label: 'Ngày chiếu' },
          { key: 'show_time', label: 'Giờ chiếu', render: (row) => row.show_time?.slice(0, 5) },
          { key: 'price', label: 'Giá vé', render: (row) => `${Number(row.price).toLocaleString('vi-VN')} đ` },
        ]}
        rows={showtimes}
        onEdit={openEdit}
        onDelete={handleDelete}
      />

      <Modal show={showModal} title={editingId ? 'Sửa suất chiếu' : 'Thêm suất chiếu'} onClose={() => setShowModal(false)}>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Phim</label>
            <select className="form-select" value={form.movie_id} onChange={(e) => setForm({ ...form, movie_id: e.target.value })}>
              {movies.map((m) => (
                <option key={m.id} value={m.id}>{m.title}</option>
              ))}
            </select>
          </div>
          <div className="mb-3">
            <label className="form-label">Phòng chiếu</label>
            <select className="form-select" value={form.room_id} onChange={(e) => setForm({ ...form, room_id: e.target.value })}>
              {rooms.map((r) => (
                <option key={r.id} value={r.id}>{r.Cinema?.name} - {r.name}</option>
              ))}
            </select>
          </div>
          <div className="row">
            <div className="col-6 mb-3">
              <label className="form-label">Ngày chiếu</label>
              <input type="date" className="form-control" value={form.show_date} onChange={(e) => setForm({ ...form, show_date: e.target.value })} />
            </div>
            <div className="col-6 mb-3">
              <label className="form-label">Giờ chiếu</label>
              <input type="time" className="form-control" value={form.show_time} onChange={(e) => setForm({ ...form, show_time: e.target.value })} />
            </div>
          </div>
          <div className="mb-3">
            <label className="form-label">Giá vé (VNĐ)</label>
            <input
              type="number"
              min={0}
              className="form-control"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
            />
          </div>
          <button type="submit" className="btn btn-primary w-100">Lưu</button>
        </form>
      </Modal>
    </div>
  );
};

export default AdminShowtimesPage;

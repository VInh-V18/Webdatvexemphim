import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { toast } from 'react-toastify';
import movieService from '../../services/movieService';
import adminService from '../../services/adminService';
import DataTable from '../../components/admin/DataTable';
import Modal from '../../components/common/Modal';
import Loader from '../../components/common/Loader';
import Pagination from '../../components/common/Pagination';
import { placeholderImage } from '../../utils/placeholder';
import { getErrorMessage } from '../../utils/getErrorMessage';
import type { Actor, Director, Genre, Movie, MovieStatus } from '../../types/models';

const uploadsUrl = import.meta.env.VITE_UPLOADS_URL || 'http://localhost:5000';

interface MovieFormState {
  title: string;
  description: string;
  duration: number | string;
  trailer: string;
  release_date: string;
  status: MovieStatus;
  genre_id: number | string;
  director_id: number | string;
  language: string;
  age_rating: string;
  actorIds: number[];
}

const emptyForm: MovieFormState = {
  title: '',
  description: '',
  duration: 90,
  trailer: '',
  release_date: '',
  status: 'coming_soon',
  genre_id: '',
  director_id: '',
  language: '',
  age_rating: '',
  actorIds: [],
};

const statusLabels: Record<MovieStatus, string> = {
  now_showing: 'Đang chiếu',
  coming_soon: 'Sắp chiếu',
  ended: 'Đã kết thúc',
};

const AdminMoviesPage = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [genres, setGenres] = useState<Genre[]>([]);
  const [directors, setDirectors] = useState<Director[]>([]);
  const [actors, setActors] = useState<Actor[]>([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<MovieFormState>(emptyForm);
  const [posterFile, setPosterFile] = useState<File | null>(null);

  const loadMovies = (page = 1) => {
    setLoading(true);
    movieService
      .getMovies({ page, limit: 10, search })
      .then((res) => {
        setMovies(res.items);
        setPagination({ page: res.pagination.page, totalPages: res.pagination.totalPages });
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    Promise.all([adminService.getGenres(), adminService.getDirectors({ limit: 100 }), adminService.getActors({ limit: 100 })]).then(
      ([genreRes, directorRes, actorRes]) => {
        setGenres(genreRes.data);
        setDirectors(directorRes.items);
        setActors(actorRes.items);
      }
    );
  }, []);

  useEffect(() => {
    loadMovies();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setPosterFile(null);
    setShowModal(true);
  };

  const openEdit = (movie: Movie) => {
    setEditingId(movie.id);
    setForm({
      title: movie.title,
      description: movie.description || '',
      duration: movie.duration,
      trailer: movie.trailer || '',
      release_date: movie.release_date || '',
      status: movie.status,
      genre_id: movie.genre_id || '',
      director_id: movie.director_id || '',
      language: movie.language || '',
      age_rating: movie.age_rating || '',
      actorIds: movie.Actors?.map((a) => a.id) || [],
    });
    setPosterFile(null);
    setShowModal(true);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.title.trim() || !form.duration) {
      toast.error('Vui lòng nhập tên phim và thời lượng');
      return;
    }

    const formData = new FormData();
    (Object.entries(form) as [keyof MovieFormState, MovieFormState[keyof MovieFormState]][]).forEach(([key, value]) => {
      if (key === 'actorIds') {
        formData.append(key, JSON.stringify(value));
      } else {
        formData.append(key, String(value));
      }
    });
    if (posterFile) formData.append('poster', posterFile);

    try {
      if (editingId) {
        await movieService.updateMovie(editingId, formData);
        toast.success('Cập nhật phim thành công');
      } else {
        await movieService.createMovie(formData);
        toast.success('Thêm phim thành công');
      }
      setShowModal(false);
      loadMovies(pagination.page);
    } catch (err) {
      toast.error(getErrorMessage(err, 'Có lỗi xảy ra'));
    }
  };

  const handleDelete = async (movie: Movie) => {
    if (!window.confirm(`Xóa phim "${movie.title}"?`)) return;
    try {
      await movieService.deleteMovie(movie.id);
      toast.success('Đã xóa phim');
      loadMovies(pagination.page);
    } catch (err) {
      toast.error(getErrorMessage(err, 'Có lỗi xảy ra'));
    }
  };

  const handleActorToggle = (actorId: number) => {
    setForm((prev) => ({
      ...prev,
      actorIds: prev.actorIds.includes(actorId)
        ? prev.actorIds.filter((id) => id !== actorId)
        : [...prev.actorIds, actorId],
    }));
  };

  return (
    <div>
      <div className="d-flex justify-content-between mb-3">
        <h3 className="fw-bold">Quản lý phim</h3>
        <button className="btn btn-primary" onClick={openCreate}>
          <i className="bi bi-plus-lg me-1" /> Thêm phim
        </button>
      </div>

      <input
        className="form-control mb-3"
        placeholder="Tìm kiếm phim..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ maxWidth: 300 }}
      />

      {loading ? (
        <Loader />
      ) : (
        <>
          <DataTable<Movie>
            columns={[
              {
                key: 'poster',
                label: 'Poster',
                render: (row) => (
                  <img
                    src={row.poster ? `${uploadsUrl}${row.poster}` : placeholderImage(50, 70)}
                    alt={row.title}
                    style={{ width: 50, height: 70, objectFit: 'cover', borderRadius: 4 }}
                  />
                ),
              },
              { key: 'title', label: 'Tên phim' },
              { key: 'Genre', label: 'Thể loại', render: (row) => row.Genre?.name },
              { key: 'duration', label: 'Thời lượng', render: (row) => `${row.duration} phút` },
              {
                key: 'status',
                label: 'Trạng thái',
                render: (row) => <span className="badge bg-secondary">{statusLabels[row.status]}</span>,
              },
            ]}
            rows={movies}
            onEdit={openEdit}
            onDelete={handleDelete}
          />
          <Pagination page={pagination.page} totalPages={pagination.totalPages} onPageChange={loadMovies} />
        </>
      )}

      <Modal show={showModal} title={editingId ? 'Sửa phim' : 'Thêm phim'} onClose={() => setShowModal(false)}>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Tên phim</label>
            <input className="form-control" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          </div>
          <div className="mb-3">
            <label className="form-label">Mô tả</label>
            <textarea className="form-control" rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>
          <div className="row">
            <div className="col-6 mb-3">
              <label className="form-label">Thời lượng (phút)</label>
              <input type="number" min={1} className="form-control" value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} />
            </div>
            <div className="col-6 mb-3">
              <label className="form-label">Ngày khởi chiếu</label>
              <input type="date" className="form-control" value={form.release_date} onChange={(e) => setForm({ ...form, release_date: e.target.value })} />
            </div>
          </div>
          <div className="mb-3">
            <label className="form-label">Trailer (YouTube URL)</label>
            <input className="form-control" value={form.trailer} onChange={(e) => setForm({ ...form, trailer: e.target.value })} />
          </div>
          <div className="row">
            <div className="col-6 mb-3">
              <label className="form-label">Thể loại</label>
              <select className="form-select" value={form.genre_id} onChange={(e) => setForm({ ...form, genre_id: e.target.value })}>
                <option value="">-- Chọn --</option>
                {genres.map((g) => (
                  <option key={g.id} value={g.id}>{g.name}</option>
                ))}
              </select>
            </div>
            <div className="col-6 mb-3">
              <label className="form-label">Đạo diễn</label>
              <select className="form-select" value={form.director_id} onChange={(e) => setForm({ ...form, director_id: e.target.value })}>
                <option value="">-- Chọn --</option>
                {directors.map((d) => (
                  <option key={d.id} value={d.id}>{d.name}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="row">
            <div className="col-6 mb-3">
              <label className="form-label">Trạng thái</label>
              <select
                className="form-select"
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value as MovieStatus })}
              >
                <option value="now_showing">Đang chiếu</option>
                <option value="coming_soon">Sắp chiếu</option>
                <option value="ended">Đã kết thúc</option>
              </select>
            </div>
            <div className="col-6 mb-3">
              <label className="form-label">Độ tuổi</label>
              <input className="form-control" value={form.age_rating} onChange={(e) => setForm({ ...form, age_rating: e.target.value })} />
            </div>
          </div>
          <div className="mb-3">
            <label className="form-label">Ngôn ngữ</label>
            <input className="form-control" value={form.language} onChange={(e) => setForm({ ...form, language: e.target.value })} />
          </div>
          <div className="mb-3">
            <label className="form-label">Poster</label>
            <input
              type="file"
              className="form-control"
              accept="image/*"
              onChange={(e: ChangeEvent<HTMLInputElement>) => setPosterFile(e.target.files?.[0] ?? null)}
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Diễn viên</label>
            <div className="d-flex flex-wrap gap-2" style={{ maxHeight: 120, overflowY: 'auto' }}>
              {actors.map((actor) => (
                <div className="form-check" key={actor.id} style={{ width: '48%' }}>
                  <input
                    type="checkbox"
                    className="form-check-input"
                    checked={form.actorIds.includes(actor.id)}
                    onChange={() => handleActorToggle(actor.id)}
                  />
                  <label className="form-check-label small">{actor.name}</label>
                </div>
              ))}
            </div>
          </div>
          <button type="submit" className="btn btn-primary w-100">Lưu</button>
        </form>
      </Modal>
    </div>
  );
};

export default AdminMoviesPage;

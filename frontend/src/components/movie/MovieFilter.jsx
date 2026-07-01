// Filter bar for the movie list page: genre, status and sort order.
const MovieFilter = ({ genres, filters, onChange }) => {
  const handleFieldChange = (field) => (e) => onChange({ ...filters, [field]: e.target.value });

  return (
    <div className="row g-2 mb-4">
      <div className="col-md-3">
        <select className="form-select" value={filters.genreId} onChange={handleFieldChange('genreId')}>
          <option value="">Tất cả thể loại</option>
          {genres.map((g) => (
            <option key={g.id} value={g.id}>{g.name}</option>
          ))}
        </select>
      </div>
      <div className="col-md-3">
        <select className="form-select" value={filters.status} onChange={handleFieldChange('status')}>
          <option value="">Tất cả trạng thái</option>
          <option value="now_showing">Đang chiếu</option>
          <option value="coming_soon">Sắp chiếu</option>
          <option value="ended">Đã kết thúc</option>
        </select>
      </div>
      <div className="col-md-3">
        <select className="form-select" value={filters.sortBy} onChange={handleFieldChange('sortBy')}>
          <option value="created_at">Mới nhất</option>
          <option value="title">Tên phim (A-Z)</option>
          <option value="release_date">Ngày khởi chiếu</option>
          <option value="duration">Thời lượng</option>
        </select>
      </div>
      <div className="col-md-3">
        <select className="form-select" value={filters.order} onChange={handleFieldChange('order')}>
          <option value="DESC">Giảm dần</option>
          <option value="ASC">Tăng dần</option>
        </select>
      </div>
    </div>
  );
};

export default MovieFilter;

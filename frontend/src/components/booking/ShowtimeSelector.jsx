// Groups showtimes by cinema and date, letting the user pick a cinema
// then a specific time slot.
const ShowtimeSelector = ({ showtimes, selectedShowtimeId, onSelect }) => {
  const byCinema = showtimes.reduce((acc, st) => {
    const cinemaName = st.Room?.Cinema?.name || 'Rạp chưa xác định';
    acc[cinemaName] = acc[cinemaName] || [];
    acc[cinemaName].push(st);
    return acc;
  }, {});

  if (showtimes.length === 0) {
    return <p className="text-muted">Chưa có suất chiếu nào cho phim này.</p>;
  }

  return (
    <div>
      {Object.entries(byCinema).map(([cinemaName, cinemaShowtimes]) => (
        <div key={cinemaName} className="mb-3">
          <h6 className="fw-bold"><i className="bi bi-building me-1" /> {cinemaName}</h6>
          <div className="d-flex flex-wrap gap-2">
            {cinemaShowtimes.map((st) => (
              <button
                key={st.id}
                className={`btn btn-sm ${selectedShowtimeId === st.id ? 'btn-primary' : 'btn-outline-secondary'}`}
                onClick={() => onSelect(st)}
              >
                {st.show_date} - {st.show_time?.slice(0, 5)}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ShowtimeSelector;

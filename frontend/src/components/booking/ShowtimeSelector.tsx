import { useEffect, useState } from 'react';
import type { Showtime } from '../../types/models';

const DOW_LABELS = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];

const formatDateChip = (dateStr: string) => {
  const d = new Date(`${dateStr}T00:00:00`);
  return { dow: DOW_LABELS[d.getDay()], dom: d.getDate(), month: d.getMonth() + 1 };
};

interface ShowtimeSelectorProps {
  showtimes: Showtime[];
  selectedShowtimeId?: number | null;
  onSelect: (showtime: Showtime) => void;
}

// CGV/Lotte-style two-step showtime picker: choose a date from a
// horizontal strip first, then a cinema + time slot for that date.
const ShowtimeSelector = ({ showtimes, selectedShowtimeId, onSelect }: ShowtimeSelectorProps) => {
  const dates = [...new Set(showtimes.map((s) => s.show_date))].sort();
  const [selectedDate, setSelectedDate] = useState<string | undefined>(dates[0]);

  useEffect(() => {
    if (dates.length && !dates.includes(selectedDate ?? '')) setSelectedDate(dates[0]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showtimes]);

  if (showtimes.length === 0) {
    return <p className="text-muted">Chưa có suất chiếu nào cho phim này.</p>;
  }

  const byCinema = showtimes
    .filter((s) => s.show_date === selectedDate)
    .reduce<Record<string, Showtime[]>>((acc, st) => {
      const cinemaName = st.Room?.Cinema?.name || 'Rạp chưa xác định';
      acc[cinemaName] = acc[cinemaName] || [];
      acc[cinemaName].push(st);
      return acc;
    }, {});

  return (
    <div>
      <div className="date-strip mb-3">
        {dates.map((date) => {
          const chip = formatDateChip(date);
          return (
            <div
              key={date}
              className={`date-chip ${date === selectedDate ? 'active' : ''}`}
              onClick={() => setSelectedDate(date)}
            >
              <span className="dow">{chip.dow}</span>
              <span className="dom">{chip.dom}/{chip.month}</span>
            </div>
          );
        })}
      </div>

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
                {st.show_time?.slice(0, 5)}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ShowtimeSelector;

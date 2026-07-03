import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';

// Header search bar - navigates to the movie list page with a `search` query param.
const SearchBar = () => {
  const [keyword, setKeyword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    navigate(`/movies?search=${encodeURIComponent(keyword.trim())}`);
  };

  return (
    <form className="d-flex" role="search" onSubmit={handleSubmit}>
      <input
        type="search"
        className="form-control me-2"
        placeholder="Tìm kiếm phim..."
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />
      <button className="btn btn-primary" type="submit">
        <i className="bi bi-search" />
      </button>
    </form>
  );
};

export default SearchBar;

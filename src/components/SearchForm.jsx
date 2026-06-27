import { useState } from 'react';

function SearchForm({ onSearch, loading }) {
  const [city, setCity] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    onSearch(city);
  };

  return (
    <form className="search-card" onSubmit={handleSubmit}>
      <label htmlFor="city-search">City name</label>
      <div className="search-card__controls">
        <input
          id="city-search"
          type="text"
          value={city}
          onChange={(event) => setCity(event.target.value)}
          placeholder="Example: London, Tokyo, Cairo"
          autoComplete="address-level2"
        />
        <button className="button button--primary" type="submit" disabled={loading}>
          {loading ? 'Searching...' : 'Search'}
        </button>
      </div>
    </form>
  );
}

export default SearchForm;

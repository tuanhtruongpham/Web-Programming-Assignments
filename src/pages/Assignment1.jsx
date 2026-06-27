import { useState } from 'react';
import ErrorMessage from '../components/ErrorMessage.jsx';
import { calculateZodiac } from '../services/zodiacService.js';

const initialForm = {
  day: '',
  month: '',
  year: '',
};

function Assignment1() {
  const [form, setForm] = useState(initialForm);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');

    try {
      setResult(calculateZodiac(form));
    } catch (calculationError) {
      setResult(null);
      setError(calculationError.message);
    }
  };

  return (
    <section className="page-section zodiac-page">
      <div className="page-heading">
        <p className="eyebrow">Assignment 1</p>
        <h2>Chinese Zodiac & Western Zodiac</h2>
        <p>
          Enter a birth date to calculate the Chinese zodiac animal, Heavenly Stem,
          Earthly Branch, and Western zodiac sign using JavaScript date logic only.
        </p>
      </div>

      <form className="form-card zodiac-form" onSubmit={handleSubmit}>
        <div className="form-grid form-grid--three">
          <label>
            Day
            <input
              type="number"
              name="day"
              min="1"
              max="31"
              value={form.day}
              onChange={handleChange}
              placeholder="DD"
            />
          </label>
          <label>
            Month
            <input
              type="number"
              name="month"
              min="1"
              max="12"
              value={form.month}
              onChange={handleChange}
              placeholder="MM"
            />
          </label>
          <label>
            Year
            <input
              type="number"
              name="year"
              min="1900"
              max="2100"
              value={form.year}
              onChange={handleChange}
              placeholder="YYYY"
            />
          </label>
        </div>

        <button className="button button--primary" type="submit">
          Search
        </button>
      </form>

      <ErrorMessage message={error} />

      {result ? (
        <div className="zodiac-results">
          <article className="zodiac-card zodiac-card--feature">
            <img src={result.chineseImage} alt={`${result.chineseZodiacName} zodiac`} />
            <div>
              <p className="eyebrow">Chinese Zodiac Name</p>
              <h3>{result.chineseZodiacName}</h3>
              <p>{result.stemBranch}</p>
            </div>
          </article>

          <article className="zodiac-card">
            <p className="eyebrow">Heavenly Stem + Earthly Branch</p>
            <h3>{result.heavenlyStem}</h3>
            <p>{result.earthlyBranch}</p>
          </article>

          <article className="zodiac-card zodiac-card--feature">
            <img src={result.westernImage} alt={`${result.westernZodiacName} zodiac`} />
            <div>
              <p className="eyebrow">Western Zodiac Name</p>
              <h3>{result.westernZodiacName}</h3>
              <p>Calculated from the birth day and month.</p>
            </div>
          </article>
        </div>
      ) : (
        !error && (
          <div className="empty-state">
            <span aria-hidden="true">✨</span>
            <h3>Your zodiac result is waiting</h3>
            <p>Fill in day, month, and year, then press Search to reveal both signs.</p>
          </div>
        )
      )}
    </section>
  );
}

export default Assignment1;

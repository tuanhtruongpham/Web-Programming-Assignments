import { useEffect, useState } from 'react';
import ErrorMessage from '../components/ErrorMessage.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import { getProvinces, getWardsByProvince } from '../services/locationService.js';

const initialForm = {
  fullName: '',
  citizenId: '',
  birthday: '',
  phoneNumber: '',
  email: '',
  province: '',
  ward: '',
  address: '',
};

function Assignment3() {
  const [form, setForm] = useState(initialForm);
  const [provinces, setProvinces] = useState([]);
  const [wards, setWards] = useState([]);
  const [loadingProvinces, setLoadingProvinces] = useState(true);
  const [loadingWards, setLoadingWards] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const loadProvinces = async () => {
      setLoadingProvinces(true);
      setError('');

      try {
        const provinceOptions = await getProvinces();
        setProvinces(provinceOptions);
      } catch (requestError) {
        setError('Unable to load provinces. Please check your connection and try again.');
      } finally {
        setLoadingProvinces(false);
      }
    };

    loadProvinces();
  }, []);

  const handleProvinceChange = async (event) => {
    const provinceCode = event.target.value;
    setForm((currentForm) => ({
      ...currentForm,
      province: provinceCode,
      ward: '',
    }));
    setWards([]);
    setSuccess('');

    if (!provinceCode) return;

    setLoadingWards(true);
    setError('');

    try {
      const wardOptions = await getWardsByProvince(provinceCode);
      setWards(wardOptions);
    } catch (requestError) {
      setError('Unable to load wards for the selected province. Please try again.');
    } finally {
      setLoadingWards(false);
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));
    setSuccess('');
  };

  const validateForm = () => {
    const missingField = Object.entries(form).find(([, value]) => !String(value).trim());

    if (missingField) {
      return 'Please complete all required fields before submitting.';
    }

    if (!/^\d{9,12}$/.test(form.citizenId.trim())) {
      return 'Citizen ID should contain 9 to 12 digits.';
    }

    if (!/^\+?\d{9,15}$/.test(form.phoneNumber.trim())) {
      return 'Phone number should contain 9 to 15 digits.';
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      return 'Please enter a valid email address.';
    }

    return '';
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');
    setSuccess('');

    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    const provinceName = provinces.find((province) => String(province.code) === form.province)?.name;
    const wardName = wards.find((ward) => String(ward.code) === form.ward)?.name;
    setSuccess(`Registration submitted successfully for ${form.fullName} in ${wardName}, ${provinceName}.`);
    setForm(initialForm);
    setWards([]);
  };

  return (
    <section className="page-section registration-page">
      <div className="page-heading">
        <p className="eyebrow">Assignment 3</p>
        <h2>Citizen Residence Registration</h2>
        <p>
          Fill out the citizen residence form. Provinces and wards are loaded from the
          public Vietnam administrative API with Axios.
        </p>
      </div>

      {loadingProvinces && <LoadingSpinner />}
      <ErrorMessage message={error} />
      {success && (
        <div className="success-message" role="status">
          <strong>Success</strong>
          <p>{success}</p>
        </div>
      )}

      <form className="form-card registration-form" onSubmit={handleSubmit}>
        <div className="form-grid">
          <label>
            Full Name
            <input name="fullName" value={form.fullName} onChange={handleChange} placeholder="Nguyen Van A" />
          </label>
          <label>
            Citizen ID
            <input name="citizenId" value={form.citizenId} onChange={handleChange} placeholder="012345678901" />
          </label>
          <label>
            Birthday
            <input type="date" name="birthday" value={form.birthday} onChange={handleChange} />
          </label>
          <label>
            Phone Number
            <input name="phoneNumber" value={form.phoneNumber} onChange={handleChange} placeholder="0901234567" />
          </label>
          <label>
            Email
            <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="student@example.com" />
          </label>
          <label>
            Province
            <select name="province" value={form.province} onChange={handleProvinceChange} disabled={loadingProvinces}>
              <option value="">Select province</option>
              {provinces.map((province) => (
                <option key={province.code} value={province.code}>
                  {province.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Ward
            <select name="ward" value={form.ward} onChange={handleChange} disabled={!form.province || loadingWards}>
              <option value="">{loadingWards ? 'Loading wards...' : 'Select ward'}</option>
              {wards.map((ward) => (
                <option key={ward.code} value={ward.code}>
                  {ward.name} - {ward.districtName}
                </option>
              ))}
            </select>
          </label>
          <label className="form-grid__full">
            Address
            <textarea name="address" value={form.address} onChange={handleChange} placeholder="House number, street name" rows="4" />
          </label>
        </div>

        <button className="button button--primary" type="submit">
          Submit Registration
        </button>
      </form>
    </section>
  );
}

export default Assignment3;

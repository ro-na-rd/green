import { useEffect, useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import api from '../api/axios.js';
import { useAuth } from '../context/AuthContext.jsx';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';

const RegisterPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'restaurant',
    location: '',
    companyName: '',
    phone: '',
    vehicleType: '',
    operatingArea: '',
    preferredCategories: [],
  });

  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const role = params.get('role');
    if (role && ['restaurant', 'collector', 'admin'].includes(role)) {
      setForm((prev) => ({ ...prev, role }));
    }
  }, [location.search]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleRoleChange = (e) => {
    const role = e.target.value;
    setForm({
      name: '',
      email: '',
      password: '',
      role,
      location: form.location,
      companyName: role === 'restaurant' ? form.companyName : '',
      phone: role === 'collector' ? form.phone : '',
      vehicleType: role === 'collector' ? form.vehicleType : '',
      operatingArea: role === 'collector' ? form.operatingArea : '',
      preferredCategories: [],
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const payload = { ...form };
      const { data } = await api.post('/auth/register', payload);
      login(data.user, data.token);

      if (data.user.role === 'restaurant') {
        navigate('/dashboard/restaurant', { replace: true });
      } else if (data.user.role === 'collector') {
        navigate('/dashboard/collector', { replace: true });
      } else {
        navigate('/', { replace: true });
      }
    } catch (err) {
      const msg =
        err.response?.data?.message || 'Unable to register. Please try again later.';
      setError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-auth">
      <Navbar />
      <main className="auth-main">
        <div className="auth-card">
          <h1 className="auth-title">Join Green Bit</h1>
          <p className="auth-subtitle">
            Create an account to start managing surplus food.
          </p>
          {error && (
            <div className="auth-error">
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="auth-grid-two">
              <div>
                <label htmlFor="role" className="auth-label">Register as</label>
                <select id="role" name="role" value={form.role} onChange={handleRoleChange} className="auth-input">
                  <option value="restaurant">Restaurant / Donor</option>
                  <option value="collector">Collector / Shelter</option>
                </select>
              </div>
              <div>
                <label htmlFor="name" className="auth-label">Full Name</label>
                <input id="name" name="name" type="text" value={form.name} onChange={handleChange} className="auth-input" required />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="auth-label">Email</label>
              <input id="email" name="email" type="email" value={form.email} onChange={handleChange} className="auth-input" required />
            </div>

            <div className="auth-grid-two">
              <div>
                <label htmlFor="password" className="auth-label">Password</label>
                <input id="password" name="password" type="password" value={form.password} onChange={handleChange} className="auth-input" required />
              </div>
              <div>
                <label htmlFor="location" className="auth-label">City / Area</label>
                <input id="location" name="location" type="text" value={form.location} onChange={handleChange} className="auth-input" placeholder="e.g Downtown" />
              </div>
            </div>

            {form.role === 'restaurant' && (
              <div>
                <label htmlFor="companyName" className="auth-label">Company / Restaurant Name *</label>
                <input id="companyName" name="companyName" type="text" value={form.companyName} onChange={handleChange} className="auth-input" required placeholder="GreenStay Hotels" />
              </div>
            )}

            {form.role === 'collector' && (
              <>
                <div className="auth-grid-two">
                  <div>
                    <label htmlFor="phone" className="auth-label">Phone *</label>
                    <input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange} className="auth-input" required placeholder="Phone number" />
                  </div>
                  <div>
                    <label htmlFor="vehicleType" className="auth-label">Vehicle Type *</label>
                    <select id="vehicleType" name="vehicleType" value={form.vehicleType} onChange={handleChange} className="auth-input" required>
                      <option value="">Select vehicle</option>
                      <option value="motorcycle">Motorcycle</option>
                      <option value="car">Car</option>
                      <option value="van">Van</option>
                      <option value="truck">Truck</option>
                      <option value="foot">On Foot</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="operatingArea" className="auth-label">Operating Area *</label>
                  <input id="operatingArea" name="operatingArea" type="text" value={form.operatingArea} onChange={handleChange} className="auth-input" required placeholder="Areas you can serve" />
                </div>
              </>
            )}

            <button type="submit" disabled={submitting} className="auth-submit">
              {submitting ? 'Creating account...' : 'Create account'}
            </button>
          </form>
          <p className="auth-footer-text">
            Already have an account?{' '}
            <Link to="/login" className="auth-footer-link">Sign in</Link>
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default RegisterPage;

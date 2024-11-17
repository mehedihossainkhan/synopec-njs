'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

const AddAdmin = () => {
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const [data, setData] = useState({
    firstname: '',
    lastname: '',
    email: '',
    phone: '',
    isadmin: true,
    password: '',
  });

  // Form submission handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);
    setLoading(true);

    // Input validation
    if (!data.firstname || !data.lastname || !data.email || !data.phone || !data.password) {
      setError('Please fill in all fields.');
      setLoading(false);
      return;
    }

    try {
      // Make API request to create admin account
      const res = await fetch('/api/admin/newadmin', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (res.ok) {
        setSuccess(true);
        setData({
          firstname: '',
          lastname: '',
          email: '',
          phone: '',
          isadmin: true,
          password: '',
        });
        setTimeout(() => router.push('/store/dashboard'), 1500); // Redirect after success
      } else {
        setError(result.message || 'Failed to create admin account.');
      }
    } catch (error) {
      setError('An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-address-add-new">
      <div className="edit-profile-form-wrapper">
        <h2>Create Admin Account</h2>
        {error && <div className="alert alert-danger">{error}</div>}
        {success && <div className="alert alert-info">Admin account created successfully!</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group-layout">
            <div className="form-group">
              <label htmlFor="firstname">Firstname*</label>
              <input
                type="text"
                id="firstname"
                name="firstname"
                placeholder="Firstname"
                required
                onChange={(e) => setData({ ...data, firstname: e.target.value })}
                value={data.firstname}
              />
            </div>
            <div className="form-group">
              <label htmlFor="lastname">Lastname*</label>
              <input
                type="text"
                id="lastname"
                name="lastname"
                placeholder="Lastname"
                required
                onChange={(e) => setData({ ...data, lastname: e.target.value })}
                value={data.lastname}
              />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="email">Email*</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Email"
              required
              onChange={(e) => setData({ ...data, email: e.target.value })}
              value={data.email}
            />
          </div>
          <div className="form-group">
            <label htmlFor="phone">Phone*</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              placeholder="Phone Number"
              required
              onChange={(e) => setData({ ...data, phone: e.target.value })}
              value={data.phone}
              maxLength={11}
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password*</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Password"
              required
              onChange={(e) => setData({ ...data, password: e.target.value })}
              value={data.password}
            />
          </div>
          <div className="edit-from-button-wrap p-t-35">
            <button type="button" onClick={() => router.back()}>
              Go Back
            </button>
            <button className="save-btn" type="submit" disabled={loading}>
              {loading ? 'Creating...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddAdmin;

import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './AddMember.css';

function AddMember() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '', role: '', email: '', phone: '', bio: '',
  });
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Name is required';
    if (!formData.role.trim()) errs.role = 'Role is required';
    if (!formData.email.trim()) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) errs.email = 'Enter a valid email';
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setLoading(true);
    try {
      const data = new FormData();
      Object.entries(formData).forEach(([k, v]) => data.append(k, v));
      if (image) data.append('image', image);

      await axios.post('/api/members', data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setSuccess(true);
      setTimeout(() => navigate('/members'), 1500);
    } catch (err) {
      setErrors({ submit: err.response?.data?.error || 'Something went wrong' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-page">
      <div className="container">
        <div className="add-header">
          <h1 className="page-title">Add <span className="gradient-text">Member</span></h1>
          <p className="page-sub">Fill in the details below to add a new team member.</p>
        </div>

        <div className="form-card">
          {success && (
            <div className="alert alert-success">
              ✅ Member added successfully! Redirecting…
            </div>
          )}
          {errors.submit && (
            <div className="alert alert-error">❌ {errors.submit}</div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            {/* Image Upload */}
            <div className="image-upload-area">
              <label htmlFor="image-input" className="image-label">
                {preview ? (
                  <img src={preview} alt="Preview" className="image-preview" />
                ) : (
                  <div className="image-placeholder">
                    <span className="upload-icon">📷</span>
                    <span>Click to upload photo</span>
                    <span className="upload-hint">JPG, PNG up to 5MB</span>
                  </div>
                )}
              </label>
              <input
                id="image-input"
                type="file"
                accept="image/*"
                onChange={handleImage}
                className="hidden-input"
              />
            </div>

            {/* Fields */}
            <div className="form-grid">
              <div className={`form-group ${errors.name ? 'has-error' : ''}`}>
                <label>Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Gopal Kumar"
                />
                {errors.name && <span className="error-msg">{errors.name}</span>}
              </div>

              <div className={`form-group ${errors.role ? 'has-error' : ''}`}>
                <label>Role *</label>
                <input
                  type="text"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  placeholder="e.g. Frontend Developer"
                />
                {errors.role && <span className="error-msg">{errors.role}</span>}
              </div>

              <div className={`form-group ${errors.email ? 'has-error' : ''}`}>
                <label>Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. gopal@team.com"
                />
                {errors.email && <span className="error-msg">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label>Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="e.g. +91 98765 43210"
                />
              </div>

              <div className="form-group full-width">
                <label>Bio</label>
                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  placeholder="A short description about the member…"
                  rows={4}
                />
              </div>
            </div>

            <div className="form-actions">
              <button
                type="button"
                className="btn-outline"
                onClick={() => navigate('/')}
              >
                Cancel
              </button>
              <button type="submit" className="btn-submit" disabled={loading}>
                {loading ? (
                  <span className="spinner"></span>
                ) : (
                  '＋ Add Member'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddMember;

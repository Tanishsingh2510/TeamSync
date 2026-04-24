import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate, Link } from 'react-router-dom';
import './MemberDetails.css';

function MemberDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMember = async () => {
      try {
        const res = await axios.get(`/api/members/${id}`);
        setMember(res.data);
      } catch (err) {
        setError(err.response?.status === 404 ? 'Member not found.' : 'Failed to load member.');
      } finally {
        setLoading(false);
      }
    };
    fetchMember();
  }, [id]);

  const getImageUrl = (filename) =>
    filename ? `http://localhost:5000/uploads/${filename}` : null;

  const formatDate = (iso) => {
    if (!iso) return '—';
    return new Date(iso).toLocaleDateString('en-IN', {
      year: 'numeric', month: 'long', day: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="details-page">
        <div className="container">
          <div className="loading-state">
            <div className="loading-spinner"></div>
            <p>Loading member profile…</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="details-page">
        <div className="container">
          <div className="error-state">
            <span>😕</span>
            <h3>{error}</h3>
            <Link to="/members" className="back-btn">← Back to Members</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="details-page">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/members">Members</Link>
          <span>/</span>
          <span>{member.name}</span>
        </nav>

        <div className="details-card">
          {/* Left: avatar */}
          <div className="details-avatar-col">
            <div className="avatar-wrap">
              {getImageUrl(member.image) ? (
                <img
                  src={getImageUrl(member.image)}
                  alt={member.name}
                  className="details-avatar"
                />
              ) : (
                <div className="details-avatar-placeholder">
                  {member.name.charAt(0).toUpperCase()}
                </div>
              )}
            </div>
            <span className="details-role">{member.role}</span>
            <div className="details-joined">
              🗓 Joined {formatDate(member.createdAt)}
            </div>
          </div>

          {/* Right: info */}
          <div className="details-info-col">
            <h1 className="details-name">{member.name}</h1>

            {member.bio && (
              <p className="details-bio">{member.bio}</p>
            )}

            <div className="details-fields">
              <div className="detail-row">
                <span className="detail-label">Email</span>
                <a href={`mailto:${member.email}`} className="detail-value link">
                  {member.email}
                </a>
              </div>
              {member.phone && (
                <div className="detail-row">
                  <span className="detail-label">Phone</span>
                  <a href={`tel:${member.phone}`} className="detail-value link">
                    {member.phone}
                  </a>
                </div>
              )}
              <div className="detail-row">
                <span className="detail-label">Role</span>
                <span className="detail-value">{member.role}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Member ID</span>
                <span className="detail-value mono">{member._id}</span>
              </div>
            </div>

            <div className="details-actions">
              <button className="btn-back" onClick={() => navigate(-1)}>
                ← Back
              </button>
              <Link to="/add" className="btn-add">＋ Add Another</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MemberDetails;

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import './ViewMembers.css';

function ViewMembers() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      const res = await axios.get('/api/members');
      setMembers(res.data);
    } catch (err) {
      setError('Failed to load members. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this member?')) return;
    try {
      await axios.delete(`/api/members/${id}`);
      setMembers((prev) => prev.filter((m) => m._id !== id));
    } catch {
      alert('Failed to delete member.');
    }
  };

  const getImageUrl = (filename) =>
    filename ? `http://localhost:5000/uploads/${filename}` : null;

  if (loading) {
    return (
      <div className="members-page">
        <div className="container">
          <div className="loading-state">
            <div className="loading-spinner"></div>
            <p>Loading team members…</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="members-page">
      <div className="container">
        <div className="members-header">
          <div>
            <h1 className="page-title">The <span className="gradient-text">Team</span></h1>
            <p className="page-sub">{members.length} member{members.length !== 1 ? 's' : ''} in your roster</p>
          </div>
          <Link to="/add" className="add-btn">＋ Add Member</Link>
        </div>

        {error && <div className="error-banner">⚠️ {error}</div>}

        {members.length === 0 && !error ? (
          <div className="empty-state">
            <div className="empty-icon">👥</div>
            <h3>No members yet</h3>
            <p>Start building your team by adding the first member.</p>
            <Link to="/add" className="add-btn">＋ Add First Member</Link>
          </div>
        ) : (
          <div className="members-grid">
            {members.map((member, i) => (
              <div
                className="member-card"
                key={member._id}
                style={{ '--delay': `${i * 0.06}s` }}
              >
                <div className="card-image-wrap">
                  {getImageUrl(member.image) ? (
                    <img
                      src={getImageUrl(member.image)}
                      alt={member.name}
                      className="card-avatar"
                    />
                  ) : (
                    <div className="card-avatar-placeholder">
                      {member.name.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <div className="card-glow"></div>
                </div>
                <div className="card-body">
                  <h3 className="card-name">{member.name}</h3>
                  <span className="card-role">{member.role}</span>
                  <p className="card-email">✉️ {member.email}</p>
                  {member.phone && <p className="card-phone">📞 {member.phone}</p>}
                </div>
                <div className="card-actions">
                  <Link to={`/members/${member._id}`} className="btn-details">
                    View Details
                  </Link>
                  <button
                    className="btn-delete"
                    onClick={() => handleDelete(member._id)}
                    title="Delete member"
                  >
                    🗑
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ViewMembers;

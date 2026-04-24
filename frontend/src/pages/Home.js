import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg">
          <div className="orb orb-1"></div>
          <div className="orb orb-2"></div>
          <div className="grid-overlay"></div>
        </div>
        <div className="container hero-inner">
          <div className="hero-badge">
            <span className="badge-dot"></span>
            Team Management Platform
          </div>
          <h1 className="hero-title">
            Meet the <span className="gradient-text">Team</span><br />
            Behind the Vision
          </h1>
          <p className="hero-sub">
            Manage your team members efficiently. Add profiles, track roles,
            and keep everyone's contact info in one sleek hub.
          </p>
          <div className="hero-actions">
            <Link to="/add" className="btn btn-primary">
              <span>＋</span> Add Member
            </Link>
            <Link to="/members" className="btn btn-secondary">
              View Members →
            </Link>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="stats-bar">
        <div className="container stats-inner">
          <div className="stat-item">
            <span className="stat-icon">👥</span>
            <div>
              <div className="stat-label">Team Members</div>
              <div className="stat-desc">Manage all profiles</div>
            </div>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-icon">📋</span>
            <div>
              <div className="stat-label">Roles & Contacts</div>
              <div className="stat-desc">Stored securely</div>
            </div>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-icon">🖼️</span>
            <div>
              <div className="stat-label">Photo Profiles</div>
              <div className="stat-desc">With image upload</div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature cards */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">Everything you need</h2>
          <div className="feature-grid">
            <div className="feature-card" style={{ '--delay': '0s' }}>
              <div className="feature-icon">➕</div>
              <h3>Add Members</h3>
              <p>Fill out a simple form with name, role, email, phone, bio and a profile photo.</p>
              <Link to="/add" className="feature-link">Go to form →</Link>
            </div>
            <div className="feature-card" style={{ '--delay': '0.1s' }}>
              <div className="feature-icon">🗂️</div>
              <h3>View All Members</h3>
              <p>Browse the full list of team members with profile images and roles displayed.</p>
              <Link to="/members" className="feature-link">View list →</Link>
            </div>
            <div className="feature-card" style={{ '--delay': '0.2s' }}>
              <div className="feature-icon">🔍</div>
              <h3>Member Details</h3>
              <p>Click any member to see their full profile with all contact information.</p>
              <Link to="/members" className="feature-link">Explore →</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;

import React, { useState } from 'react';
import './ProfileCard.css';
import { FaGithub, FaYoutube, FaFacebook } from 'react-icons/fa';

function ProfileCard({ profile }) {
  // === Theme & Card States ===
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [viewCount, setViewCount] = useState(0);
  const [favoriteHobbies, setFavoriteHobbies] = useState([]);
  const [showContactForm, setShowContactForm] = useState(false);

  const toggleTheme = () => setIsDarkMode(prev => !prev);
  const cardClassName = `profile-card ${isDarkMode ? 'dark' : ''}`;

  // === Helpers ===
  const getInitials = (name) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();
  };

  const iconMap = {
    GitHub: <FaGithub />,
    Youtube: <FaYoutube />,
    Facebook: <FaFacebook />,
  };

  // === Handlers ===
  const handleCardClick = () => setViewCount(prev => prev + 1);

  const toggleFavoriteHobby = (hobby) => {
    setFavoriteHobbies(prev => 
      prev.includes(hobby) ? prev.filter(h => h !== hobby) : [...prev, hobby]
    );
  };

  const handleSkillClick = (skill) => {
    alert(`${profile.name} มีความเชี่ยวชาญใน ${skill}!`);
  };

  const handleContactClick = () => setShowContactForm(true);

  return (
    <div className={cardClassName} onClick={handleCardClick}>
      {/* 🌟 View Counter */}
      <div className="view-counter">👁️ Views: {viewCount}</div>

      {/* Profile Header */}
      <div className="profile-header">
        <button 
          className="theme-toggle"
          onClick={(e) => { e.stopPropagation(); toggleTheme(); }}
          title={isDarkMode ? "สลับเป็นโหมดสว่าง" : "สลับเป็นโหมดมืด"}
        >
          {isDarkMode ? '☀️' : '🌙'}
        </button>
        <div className="profile-avatar">{getInitials(profile.name)}</div>
        <h1 className="profile-name">{profile.name}</h1>
        <div className="student-id">{profile.studentId}</div>
      </div>

      {/* Profile Info */}
      <div className="profile-info">
        <div className="info-item">
          <div className="info-label">สาขา</div>
          <div className="info-value">{profile.major}</div>
        </div>
        <div className="info-item">
          <div className="info-label">ชั้นปี</div>
          <div className="info-value">{profile.year}</div>
        </div>
        <div className="info-item">
          <div className="info-label">อายุ</div>
          <div className="info-value">{profile.age} ปี</div>
        </div>
        <div className="info-item">
          <div className="info-label">เกรด</div>
          <div className="info-value">
            {profile.gpa.toFixed(2)}
            {profile.gpa >= 3.5 && ' 🌟'}
          </div>
        </div>
      </div>

      {/* Achievement Badges */}
      <div className="profile-section">
        <h3>🏆 Achievements</h3>
        <div className="achievements">
          {profile.gpa >= 3.5 && (
            <span className="badge achievement-badge">🌟 เกียรตินิยม</span>
          )}
          {profile.skills.length >= 5 && (
            <span className="badge achievement-badge">💪 Multi-skilled</span>
          )}
        </div>
      </div>

      {/* Hobbies */}
      <div className="profile-section">
        <h3>🎯 งานอดิเรก</h3>
        <ul className="hobbies-list">
          {profile.hobbies.map((hobby, index) => (
            <li 
              key={index}
              className={`hobby-item ${favoriteHobbies.includes(hobby) ? 'favorite' : ''}`}
              onClick={(e) => { 
                e.stopPropagation(); 
                toggleFavoriteHobby(hobby); 
              }}
            >
              {hobby} {favoriteHobbies.includes(hobby) && '💖'}
            </li>
          ))}
        </ul>
      </div>

      {/* Skills */}
      <div className="profile-section">
        <h3>💻 ทักษะ</h3>
        <div className="skills">
          {profile.skills.map((skill, index) => (
            <div
              key={index}
              className="skill-tag"
              onClick={(e) => { e.stopPropagation(); handleSkillClick(skill); }}
            >
              {skill}
            </div>
          ))}
        </div>
      </div>

      {/* Social Links */}
      {profile.socialLinks && profile.socialLinks.length > 0 && (
        <div className="profile-section">
          <h3>🌐 Social Media</h3>
          <div className="social-links">
            {profile.socialLinks.map((link, index) => (
              <a
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                title={link.platform}
                onClick={(e) => e.stopPropagation()}
              >
                {iconMap[link.platform]} {link.platform}
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Contact */}
      <button 
        className="contact-button"
        onClick={(e) => { e.stopPropagation(); handleContactClick(); }}
      >
        📧 ติดต่อ {profile.name}
      </button>

      {showContactForm && (
        <div className="contact-form">
          <h4>Contact {profile.name}</h4>
          <form onSubmit={(e) => {
            e.preventDefault();
            alert('Message sent!');
            setShowContactForm(false);
          }}>
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Message" required></textarea>
            <button type="submit">Send</button>
          </form>
        </div>
      )}
    </div>
  );
}

export default ProfileCard;

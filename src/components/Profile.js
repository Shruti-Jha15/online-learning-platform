import React, { useState, useContext } from 'react';
import { User, Mail, Calendar, Award, BookOpen, Clock, Trophy, Edit3 } from 'lucide-react';
import AuthContext from '../contexts/AuthContext';

const Profile = () => {
  const { user } = useContext(AuthContext);
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    bio: 'Passionate learner exploring the world of web development',
    location: 'New York, NY',
    joinDate: 'January 2024'
  });

  const [stats] = useState({
    totalCourses: 6,
    completedCourses: 2,
    totalLessons: 45,
    completedLessons: 23,
    totalHours: 12,
    certificates: 1,
    streak: 7
  });

  const [achievements] = useState([
    {
      id: 1,
      title: 'First Course Complete',
      description: 'Completed your first course',
      icon: '🎓',
      earned: true,
      date: '2024-01-15'
    },
    {
      id: 2,
      title: 'Quiz Master',
      description: 'Scored 100% on 5 quizzes',
      icon: '🧠',
      earned: true,
      date: '2024-01-20'
    },
    {
      id: 3,
      title: 'Learning Streak',
      description: '7 days of consistent learning',
      icon: '🔥',
      earned: true,
      date: '2024-01-25'
    },
    {
      id: 4,
      title: 'Speed Learner',
      description: 'Complete 10 lessons in one day',
      icon: '⚡',
      earned: false,
      date: null
    },
    {
      id: 5,
      title: 'Perfect Score',
      description: 'Get 100% on all quizzes in a course',
      icon: '💯',
      earned: false,
      date: null
    }
  ]);

  const [recentActivity] = useState([
    {
      id: 1,
      action: 'Completed lesson',
      course: 'Web Development Fundamentals',
      lesson: 'Introduction to HTML',
      time: '2 hours ago',
      type: 'lesson'
    },
    {
      id: 2,
      action: 'Passed quiz',
      course: 'React.js Masterclass',
      lesson: 'React Hooks Quiz',
      score: '85%',
      time: '1 day ago',
      type: 'quiz'
    },
    {
      id: 3,
      action: 'Started course',
      course: 'Node.js Backend Development',
      lesson: 'Introduction to Node.js',
      time: '2 days ago',
      type: 'course'
    },
    {
      id: 4,
      action: 'Earned certificate',
      course: 'UI/UX Design Principles',
      time: '3 days ago',
      type: 'certificate'
    }
  ]);

  const handleInputChange = (e) => {
    setProfileData({
      ...profileData,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = () => {
    // In a real app, this would save to the backend
    setIsEditing(false);
  };

  const handleCancel = () => {
    setProfileData({
      name: user?.name || '',
      email: user?.email || '',
      bio: 'Passionate learner exploring the world of web development',
      location: 'New York, NY',
      joinDate: 'January 2024'
    });
    setIsEditing(false);
  };

  return (
    <div className="profile-container">
      <div className="container">
        <div className="profile-header">
          <h1>My Profile</h1>
          <p>Manage your account settings and view your learning progress</p>
        </div>

        <div className="profile-content">
          <div className="profile-main">
            <div className="profile-card">
              <div className="profile-info">
                <div className="profile-avatar">
                  <img 
                    src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.name}&background=667eea&color=fff`} 
                    alt="Profile" 
                  />
                </div>
                <div className="profile-details">
                  {isEditing ? (
                    <div className="edit-form">
                      <div className="input-group">
                        <label htmlFor="name">Full Name</label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={profileData.name}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div className="input-group">
                        <label htmlFor="email">Email</label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={profileData.email}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div className="input-group">
                        <label htmlFor="bio">Bio</label>
                        <textarea
                          id="bio"
                          name="bio"
                          value={profileData.bio}
                          onChange={handleInputChange}
                          rows="3"
                        />
                      </div>
                      <div className="input-group">
                        <label htmlFor="location">Location</label>
                        <input
                          type="text"
                          id="location"
                          name="location"
                          value={profileData.location}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div className="edit-actions">
                        <button className="btn btn-primary" onClick={handleSave}>
                          Save Changes
                        </button>
                        <button className="btn btn-secondary" onClick={handleCancel}>
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <h2>{profileData.name}</h2>
                      <p className="profile-email">
                        <Mail size={16} />
                        {profileData.email}
                      </p>
                      <p className="profile-bio">{profileData.bio}</p>
                      <p className="profile-location">
                        📍 {profileData.location}
                      </p>
                      <p className="profile-join-date">
                        <Calendar size={16} />
                        Joined {profileData.joinDate}
                      </p>
                      <button 
                        className="edit-button"
                        onClick={() => setIsEditing(true)}
                      >
                        <Edit3 size={16} />
                        Edit Profile
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="stats-grid">
              <div className="stat-card">
                <BookOpen size={24} style={{ color: '#667eea' }} />
                <div>
                  <div className="stat-number">{stats.totalCourses}</div>
                  <div className="stat-label">Total Courses</div>
                </div>
              </div>
              <div className="stat-card">
                <Award size={24} style={{ color: '#28a745' }} />
                <div>
                  <div className="stat-number">{stats.completedCourses}</div>
                  <div className="stat-label">Completed</div>
                </div>
              </div>
              <div className="stat-card">
                <Clock size={24} style={{ color: '#ffc107' }} />
                <div>
                  <div className="stat-number">{stats.totalHours}h</div>
                  <div className="stat-label">Learning Time</div>
                </div>
              </div>
              <div className="stat-card">
                <Trophy size={24} style={{ color: '#dc3545' }} />
                <div>
                  <div className="stat-number">{stats.streak}</div>
                  <div className="stat-label">Day Streak</div>
                </div>
              </div>
            </div>

            <div className="achievements-section">
              <h3>Achievements</h3>
              <div className="achievements-grid">
                {achievements.map(achievement => (
                  <div 
                    key={achievement.id} 
                    className={`achievement-card ${achievement.earned ? 'earned' : 'locked'}`}
                  >
                    <div className="achievement-icon">
                      {achievement.earned ? achievement.icon : '🔒'}
                    </div>
                    <div className="achievement-info">
                      <h4>{achievement.title}</h4>
                      <p>{achievement.description}</p>
                      {achievement.earned && (
                        <span className="achievement-date">
                          Earned {new Date(achievement.date).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="profile-sidebar">
            <div className="recent-activity">
              <h3>Recent Activity</h3>
              <div className="activity-list">
                {recentActivity.map(activity => (
                  <div key={activity.id} className="activity-item">
                    <div className="activity-icon">
                      {activity.type === 'lesson' && '📚'}
                      {activity.type === 'quiz' && '📝'}
                      {activity.type === 'course' && '🎓'}
                      {activity.type === 'certificate' && '🏆'}
                    </div>
                    <div className="activity-content">
                      <p className="activity-action">{activity.action}</p>
                      <p className="activity-details">
                        {activity.course} - {activity.lesson}
                        {activity.score && ` (${activity.score})`}
                      </p>
                      <span className="activity-time">{activity.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;

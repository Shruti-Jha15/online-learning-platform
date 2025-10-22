import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Play, Clock, Award, BookOpen, Users, Trophy } from 'lucide-react';
import AuthContext from '../contexts/AuthContext';

const Dashboard = () => {
  const { user } = React.useContext(AuthContext);
  const [courses, setCourses] = useState([]);
  const [stats, setStats] = useState({
    totalCourses: 0,
    completedCourses: 0,
    totalLessons: 0,
    completedLessons: 0
  });

  useEffect(() => {
    // Simulate loading courses data
    const mockCourses = [
      {
        id: 1,
        title: 'Web Development Fundamentals',
        description: 'Learn HTML, CSS, and JavaScript from scratch',
        duration: '8 hours',
        progress: 75,
        totalLessons: 12,
        completedLessons: 9,
        image: '🌐',
        instructor: 'John Doe',
        level: 'Beginner'
      },
      {
        id: 2,
        title: 'React.js Masterclass',
        description: 'Master React.js with hooks, context, and modern patterns',
        duration: '12 hours',
        progress: 45,
        totalLessons: 18,
        completedLessons: 8,
        image: '⚛️',
        instructor: 'Jane Smith',
        level: 'Intermediate'
      },
      {
        id: 3,
        title: 'Node.js Backend Development',
        description: 'Build scalable backend applications with Node.js',
        duration: '10 hours',
        progress: 20,
        totalLessons: 15,
        completedLessons: 3,
        image: '🚀',
        instructor: 'Mike Johnson',
        level: 'Intermediate'
      },
      {
        id: 4,
        title: 'Database Design & SQL',
        description: 'Learn database design principles and SQL queries',
        duration: '6 hours',
        progress: 0,
        totalLessons: 10,
        completedLessons: 0,
        image: '🗄️',
        instructor: 'Sarah Wilson',
        level: 'Beginner'
      },
      {
        id: 5,
        title: 'UI/UX Design Principles',
        description: 'Master user interface and user experience design',
        duration: '9 hours',
        progress: 100,
        totalLessons: 14,
        completedLessons: 14,
        image: '🎨',
        instructor: 'Alex Chen',
        level: 'Beginner'
      },
      {
        id: 6,
        title: 'Python for Data Science',
        description: 'Data analysis and machine learning with Python',
        duration: '15 hours',
        progress: 60,
        totalLessons: 20,
        completedLessons: 12,
        image: '🐍',
        instructor: 'Dr. Emily Davis',
        level: 'Advanced'
      }
    ];

    setCourses(mockCourses);
    
    // Calculate stats
    const totalCourses = mockCourses.length;
    const completedCourses = mockCourses.filter(course => course.progress === 100).length;
    const totalLessons = mockCourses.reduce((sum, course) => sum + course.totalLessons, 0);
    const completedLessons = mockCourses.reduce((sum, course) => sum + course.completedLessons, 0);
    
    setStats({
      totalCourses,
      completedCourses,
      totalLessons,
      completedLessons
    });
  }, []);

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Welcome back, {user?.name}!</h1>
        <p>Continue your learning journey and achieve your goals</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-number">{stats.totalCourses}</div>
          <div className="stat-label">Total Courses</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{stats.completedCourses}</div>
          <div className="stat-label">Completed</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{stats.totalLessons}</div>
          <div className="stat-label">Total Lessons</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{stats.completedLessons}</div>
          <div className="stat-label">Completed Lessons</div>
        </div>
      </div>

      <div className="courses-section">
        <h2 style={{ color: 'white', marginBottom: '24px', fontSize: '1.8rem' }}>
          Your Courses
        </h2>
        <div className="courses-grid">
          {courses.map(course => (
            <Link key={course.id} to={`/course/${course.id}`} className="course-card">
              <div className="course-image">
                <span style={{ fontSize: '4rem' }}>{course.image}</span>
              </div>
              <div className="course-content">
                <div className="course-title">{course.title}</div>
                <div className="course-description">{course.description}</div>
                <div className="course-meta">
                  <div className="course-duration">
                    <Clock size={16} />
                    {course.duration}
                  </div>
                  <div className="course-level">{course.level}</div>
                </div>
                <div className="progress-container">
                  <div className="progress-label">
                    <span>Progress</span>
                    <span>{course.progress}%</span>
                  </div>
                  <div className="progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{ width: `${course.progress}%` }}
                    ></div>
                  </div>
                </div>
                <div className="course-stats">
                  <span>{course.completedLessons}/{course.totalLessons} lessons completed</span>
                </div>
                <div className="course-instructor">
                  <Users size={16} />
                  {course.instructor}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="achievements-section" style={{ marginTop: '40px' }}>
        <h2 style={{ color: 'white', marginBottom: '24px', fontSize: '1.8rem' }}>
          Recent Achievements
        </h2>
        <div className="achievements-grid">
          <div className="achievement-card">
            <Trophy size={32} style={{ color: '#ffd700' }} />
            <div>
              <h3>First Course Completed!</h3>
              <p>You completed your first course. Keep up the great work!</p>
            </div>
          </div>
          <div className="achievement-card">
            <Award size={32} style={{ color: '#28a745' }} />
            <div>
              <h3>Quiz Master</h3>
              <p>Scored 100% on 5 quizzes in a row!</p>
            </div>
          </div>
          <div className="achievement-card">
            <BookOpen size={32} style={{ color: '#667eea' }} />
            <div>
              <h3>Learning Streak</h3>
              <p>7 days of consistent learning!</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

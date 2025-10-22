import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Play, Clock, CheckCircle, Circle, FileText, Award } from 'lucide-react';

const CourseDetail = () => {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call to fetch course details
    const mockCourse = {
      id: parseInt(id),
      title: 'Web Development Fundamentals',
      description: 'Learn HTML, CSS, and JavaScript from scratch. This comprehensive course will take you from beginner to intermediate level in web development.',
      duration: '8 hours',
      progress: 75,
      totalLessons: 12,
      completedLessons: 9,
      image: '🌐',
      instructor: 'John Doe',
      level: 'Beginner',
      rating: 4.8,
      students: 1250
    };

    const mockLessons = [
      {
        id: 1,
        title: 'Introduction to HTML',
        type: 'video',
        duration: '25 min',
        completed: true,
        description: 'Learn the basics of HTML structure and elements'
      },
      {
        id: 2,
        title: 'HTML Forms and Input Elements',
        type: 'video',
        duration: '30 min',
        completed: true,
        description: 'Master form creation and input validation'
      },
      {
        id: 3,
        title: 'HTML Quiz 1',
        type: 'quiz',
        duration: '15 min',
        completed: true,
        description: 'Test your HTML knowledge'
      },
      {
        id: 4,
        title: 'CSS Fundamentals',
        type: 'video',
        duration: '35 min',
        completed: true,
        description: 'Learn CSS selectors, properties, and styling'
      },
      {
        id: 5,
        title: 'CSS Layout and Flexbox',
        type: 'video',
        duration: '40 min',
        completed: true,
        description: 'Master modern CSS layout techniques'
      },
      {
        id: 6,
        title: 'CSS Quiz 1',
        type: 'quiz',
        duration: '20 min',
        completed: true,
        description: 'Test your CSS knowledge'
      },
      {
        id: 7,
        title: 'JavaScript Basics',
        type: 'video',
        duration: '45 min',
        completed: true,
        description: 'Introduction to JavaScript programming'
      },
      {
        id: 8,
        title: 'DOM Manipulation',
        type: 'video',
        duration: '50 min',
        completed: true,
        description: 'Learn to interact with the Document Object Model'
      },
      {
        id: 9,
        title: 'JavaScript Quiz 1',
        type: 'quiz',
        duration: '25 min',
        completed: true,
        description: 'Test your JavaScript knowledge'
      },
      {
        id: 10,
        title: 'Building Your First Website',
        type: 'video',
        duration: '60 min',
        completed: false,
        description: 'Put it all together and build a complete website'
      },
      {
        id: 11,
        title: 'Responsive Design',
        type: 'video',
        duration: '40 min',
        completed: false,
        description: 'Make your website work on all devices'
      },
      {
        id: 12,
        title: 'Final Project Quiz',
        type: 'quiz',
        duration: '30 min',
        completed: false,
        description: 'Comprehensive quiz covering all topics'
      }
    ];

    setTimeout(() => {
      setCourse(mockCourse);
      setLessons(mockLessons);
      setLoading(false);
    }, 500);
  }, [id]);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading course...</p>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="container" style={{ padding: '40px 20px', textAlign: 'center' }}>
        <h2 style={{ color: 'white' }}>Course not found</h2>
        <Link to="/dashboard" className="btn btn-primary">Back to Dashboard</Link>
      </div>
    );
  }

  return (
    <div className="course-detail-container">
      <div className="container">
        <div className="course-header">
          <div className="course-header-content">
            <div className="course-icon">{course.image}</div>
            <div>
              <h1>{course.title}</h1>
              <p className="course-description">{course.description}</p>
              <div className="course-meta">
                <div className="meta-item">
                  <Clock size={16} />
                  <span>{course.duration}</span>
                </div>
                <div className="meta-item">
                  <Award size={16} />
                  <span>{course.level}</span>
                </div>
                <div className="meta-item">
                  <span>⭐ {course.rating}</span>
                </div>
                <div className="meta-item">
                  <span>👥 {course.students} students</span>
                </div>
              </div>
            </div>
          </div>
          <div className="course-progress-section">
            <h3>Course Progress</h3>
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
            <p className="progress-text">
              {course.completedLessons} of {course.totalLessons} lessons completed
            </p>
          </div>
        </div>

        <div className="lessons-section">
          <h2>Course Lessons</h2>
          <div className="lessons-list">
            {lessons.map((lesson, index) => (
              <div key={lesson.id} className={`lesson-item ${lesson.completed ? 'completed' : ''}`}>
                <div className="lesson-number">
                  {lesson.completed ? <CheckCircle size={20} /> : <Circle size={20} />}
                </div>
                <div className="lesson-content">
                  <div className="lesson-header">
                    <h3>{lesson.title}</h3>
                    <div className="lesson-meta">
                      <span className="lesson-type">
                        {lesson.type === 'video' ? <Play size={16} /> : <FileText size={16} />}
                        {lesson.type === 'video' ? 'Video' : 'Quiz'}
                      </span>
                      <span className="lesson-duration">
                        <Clock size={16} />
                        {lesson.duration}
                      </span>
                    </div>
                  </div>
                  <p className="lesson-description">{lesson.description}</p>
                </div>
                <div className="lesson-actions">
                  {lesson.completed ? (
                    <span className="completed-badge">Completed</span>
                  ) : (
                    <Link 
                      to={lesson.type === 'video' ? `/video/${course.id}/${lesson.id}` : `/quiz/${course.id}/${lesson.id}`}
                      className="btn btn-primary"
                    >
                      {lesson.type === 'video' ? 'Watch' : 'Take Quiz'}
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;

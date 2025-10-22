import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import ReactPlayer from 'react-player';
import { Play, Pause, Volume2, VolumeX, Maximize, ArrowLeft, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const VideoPlayer = () => {
  const { courseId, lessonId } = useParams();
  const navigate = useNavigate();
  const [lesson, setLesson] = useState(null);
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    // Simulate API call to fetch lesson data
    const mockLesson = {
      id: parseInt(lessonId),
      courseId: parseInt(courseId),
      title: 'Introduction to HTML',
      description: 'Learn the basics of HTML structure and elements. This lesson covers the fundamental concepts of HTML including tags, attributes, and document structure.',
      duration: '25:30',
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', // Sample video URL
      completed: false,
      transcript: `Welcome to Introduction to HTML! In this lesson, we'll cover:

1. What is HTML?
   - HTML stands for HyperText Markup Language
   - It's the standard markup language for creating web pages
   - HTML describes the structure of web pages using markup

2. HTML Elements
   - HTML elements are the building blocks of HTML pages
   - Elements are represented by tags
   - Most HTML elements have an opening tag and a closing tag

3. Basic HTML Structure
   - Every HTML document starts with <!DOCTYPE html>
   - The <html> element is the root element
   - The <head> element contains meta information
   - The <body> element contains the visible page content

4. Common HTML Tags
   - <h1> to <h6> for headings
   - <p> for paragraphs
   - <a> for links
   - <img> for images
   - <div> for containers

Let's start building your first HTML page!`
    };

    const mockCourse = {
      id: parseInt(courseId),
      title: 'Web Development Fundamentals',
      totalLessons: 12,
      completedLessons: 8
    };

    setTimeout(() => {
      setLesson(mockLesson);
      setCourse(mockCourse);
      setLoading(false);
    }, 500);
  }, [courseId, lessonId]);

  const handleProgress = (state) => {
    setProgress(state.played);
  };

  const handleDuration = (duration) => {
    setDuration(duration);
  };

  const handleEnded = () => {
    setPlaying(false);
    if (!completed) {
      setCompleted(true);
      toast.success('Lesson completed! Great job!');
      // In a real app, this would update the user's progress
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleNextLesson = () => {
    // Navigate to next lesson or back to course
    if (lesson.id < course.totalLessons) {
      navigate(`/video/${courseId}/${lesson.id + 1}`);
    } else {
      navigate(`/course/${courseId}`);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading video...</p>
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="container" style={{ padding: '40px 20px', textAlign: 'center' }}>
        <h2 style={{ color: 'white' }}>Lesson not found</h2>
        <Link to={`/course/${courseId}`} className="btn btn-primary">Back to Course</Link>
      </div>
    );
  }

  return (
    <div className="video-player-container">
      <div className="container">
        <div className="video-header">
          <Link to={`/course/${courseId}`} className="back-button">
            <ArrowLeft size={20} />
            Back to Course
          </Link>
          <div className="lesson-info">
            <h1>{lesson.title}</h1>
            <p>{lesson.description}</p>
          </div>
        </div>

        <div className="video-section">
          <div className="video-wrapper">
            <ReactPlayer
              url={lesson.videoUrl}
              width="100%"
              height="100%"
              playing={playing}
              muted={muted}
              onProgress={handleProgress}
              onDuration={handleDuration}
              onEnded={handleEnded}
              controls={false}
              config={{
                youtube: {
                  playerVars: { 
                    showinfo: 1,
                    controls: 1,
                    modestbranding: 1,
                    rel: 0
                  }
                }
              }}
            />
            <div className="video-overlay">
              <div className="video-controls">
                <button 
                  className="control-button"
                  onClick={() => setPlaying(!playing)}
                >
                  {playing ? <Pause size={24} /> : <Play size={24} />}
                </button>
                <button 
                  className="control-button"
                  onClick={() => setMuted(!muted)}
                >
                  {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                </button>
                <div className="progress-info">
                  <span>{formatTime(progress * duration)}</span>
                  <span>/</span>
                  <span>{lesson.duration}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="video-sidebar">
            <div className="lesson-transcript">
              <h3>Lesson Transcript</h3>
              <div className="transcript-content">
                {lesson.transcript.split('\n').map((line, index) => (
                  <p key={index}>{line}</p>
                ))}
              </div>
            </div>

            <div className="lesson-actions">
              {completed ? (
                <div className="completion-message">
                  <CheckCircle size={24} style={{ color: '#28a745' }} />
                  <span>Lesson Completed!</span>
                </div>
              ) : (
                <button 
                  className="btn btn-primary"
                  onClick={() => setCompleted(true)}
                >
                  Mark as Complete
                </button>
              )}
              
              <button 
                className="btn btn-secondary"
                onClick={handleNextLesson}
              >
                Next Lesson
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;

import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, XCircle, RotateCcw, Trophy } from 'lucide-react';
import toast from 'react-hot-toast';

const Quiz = () => {
  const { courseId, lessonId } = useParams();
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call to fetch quiz data
    const mockQuiz = {
      id: parseInt(lessonId),
      courseId: parseInt(courseId),
      title: 'HTML Fundamentals Quiz',
      description: 'Test your knowledge of HTML basics',
      timeLimit: 15, // minutes
      questions: [
        {
          id: 1,
          question: 'What does HTML stand for?',
          options: [
            'HyperText Markup Language',
            'High Tech Modern Language',
            'Home Tool Markup Language',
            'Hyperlink and Text Markup Language'
          ],
          correct: 0,
          explanation: 'HTML stands for HyperText Markup Language. It is the standard markup language for creating web pages.'
        },
        {
          id: 2,
          question: 'Which HTML element is used to create a hyperlink?',
          options: [
            '<link>',
            '<a>',
            '<href>',
            '<url>'
          ],
          correct: 1,
          explanation: 'The <a> element is used to create hyperlinks in HTML. It uses the href attribute to specify the destination URL.'
        },
        {
          id: 3,
          question: 'What is the correct HTML element for the largest heading?',
          options: [
            '<h6>',
            '<heading>',
            '<h1>',
            '<head>'
          ],
          correct: 2,
          explanation: '<h1> is the largest heading element in HTML, followed by h2, h3, h4, h5, and h6.'
        },
        {
          id: 4,
          question: 'Which HTML attribute is used to define inline styles?',
          options: [
            'class',
            'style',
            'font',
            'styles'
          ],
          correct: 1,
          explanation: 'The style attribute is used to define inline CSS styles directly on HTML elements.'
        },
        {
          id: 5,
          question: 'What is the correct HTML element for inserting a line break?',
          options: [
            '<break>',
            '<br>',
            '<lb>',
            '<linebreak>'
          ],
          correct: 1,
          explanation: '<br> is the correct HTML element for inserting a line break. It is a self-closing tag.'
        }
      ]
    };

    setTimeout(() => {
      setQuiz(mockQuiz);
      setTimeLeft(mockQuiz.timeLimit * 60); // Convert to seconds
      setLoading(false);
    }, 500);
  }, [courseId, lessonId]);

  useEffect(() => {
    if (timeLeft > 0 && !showResults) {
      const timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !showResults) {
      handleSubmitQuiz();
    }
  }, [timeLeft, showResults]);

  const handleAnswerSelect = (questionId, answerIndex) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [questionId]: answerIndex
    });
  };

  const handleNextQuestion = () => {
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      handleSubmitQuiz();
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmitQuiz = () => {
    let correctAnswers = 0;
    quiz.questions.forEach(question => {
      if (selectedAnswers[question.id] === question.correct) {
        correctAnswers++;
      }
    });

    const percentage = Math.round((correctAnswers / quiz.questions.length) * 100);
    setScore(percentage);
    setShowResults(true);
    setQuizCompleted(true);

    if (percentage >= 70) {
      toast.success(`Congratulations! You scored ${percentage}%`);
    } else {
      toast.error(`You scored ${percentage}%. Try again to improve!`);
    }
  };

  const handleRetakeQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswers({});
    setShowResults(false);
    setScore(0);
    setQuizCompleted(false);
    setTimeLeft(quiz.timeLimit * 60);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading quiz...</p>
      </div>
    );
  }

  if (!quiz) {
    return (
      <div className="container" style={{ padding: '40px 20px', textAlign: 'center' }}>
        <h2 style={{ color: 'white' }}>Quiz not found</h2>
        <Link to={`/course/${courseId}`} className="btn btn-primary">Back to Course</Link>
      </div>
    );
  }

  const currentQ = quiz.questions[currentQuestion];

  return (
    <div className="quiz-container">
      <div className="container">
        <div className="quiz-header">
          <Link to={`/course/${courseId}`} className="back-button">
            <ArrowLeft size={20} />
            Back to Course
          </Link>
          <div className="quiz-info">
            <h1>{quiz.title}</h1>
            <p>{quiz.description}</p>
          </div>
        </div>

        {!showResults ? (
          <div className="quiz-content">
            <div className="quiz-progress">
              <div className="progress-header">
                <span>Question {currentQuestion + 1} of {quiz.questions.length}</span>
                <span className="timer">
                  ⏱️ {formatTime(timeLeft)}
                </span>
              </div>
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${((currentQuestion + 1) / quiz.questions.length) * 100}%` }}
                ></div>
              </div>
            </div>

            <div className="question-card">
              <h2>{currentQ.question}</h2>
              <div className="options-list">
                {currentQ.options.map((option, index) => (
                  <div
                    key={index}
                    className={`quiz-option ${
                      selectedAnswers[currentQ.id] === index ? 'selected' : ''
                    }`}
                    onClick={() => handleAnswerSelect(currentQ.id, index)}
                  >
                    <span className="option-letter">
                      {String.fromCharCode(65 + index)}
                    </span>
                    <span className="option-text">{option}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="quiz-navigation">
              <button
                className="btn btn-secondary"
                onClick={handlePreviousQuestion}
                disabled={currentQuestion === 0}
              >
                Previous
              </button>
              <button
                className="btn btn-primary"
                onClick={handleNextQuestion}
                disabled={selectedAnswers[currentQ.id] === undefined}
              >
                {currentQuestion === quiz.questions.length - 1 ? 'Submit Quiz' : 'Next Question'}
              </button>
            </div>
          </div>
        ) : (
          <div className="quiz-results">
            <div className="results-card">
              <div className="score-display">
                <Trophy size={64} style={{ color: score >= 70 ? '#ffd700' : '#6c757d' }} />
                <h2>Quiz Complete!</h2>
                <div className="score-circle">
                  <span className="score-percentage">{score}%</span>
                </div>
                <p className="score-message">
                  {score >= 70 
                    ? 'Congratulations! You passed the quiz!' 
                    : 'Keep studying and try again to improve your score!'
                  }
                </p>
              </div>

              <div className="results-details">
                <h3>Question Review</h3>
                {quiz.questions.map((question, index) => {
                  const userAnswer = selectedAnswers[question.id];
                  const isCorrect = userAnswer === question.correct;
                  
                  return (
                    <div key={question.id} className="question-review">
                      <div className="question-header">
                        <span className="question-number">Q{index + 1}</span>
                        <span className={`result-icon ${isCorrect ? 'correct' : 'incorrect'}`}>
                          {isCorrect ? <CheckCircle size={20} /> : <XCircle size={20} />}
                        </span>
                      </div>
                      <p className="question-text">{question.question}</p>
                      <div className="answer-review">
                        <div className="user-answer">
                          <strong>Your answer:</strong> {question.options[userAnswer] || 'Not answered'}
                        </div>
                        {!isCorrect && (
                          <div className="correct-answer">
                            <strong>Correct answer:</strong> {question.options[question.correct]}
                          </div>
                        )}
                        <div className="explanation">
                          <strong>Explanation:</strong> {question.explanation}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="results-actions">
                <button className="btn btn-secondary" onClick={handleRetakeQuiz}>
                  <RotateCcw size={20} />
                  Retake Quiz
                </button>
                <Link to={`/course/${courseId}`} className="btn btn-primary">
                  Back to Course
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Quiz;

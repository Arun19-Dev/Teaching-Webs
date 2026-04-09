import { useState } from 'react';
import SectionHeader from './SectionHeader';

const QUESTIONS = [
  {
    q: 'What is React?',
    options: ['A programming language', 'A JavaScript library for building UIs', 'A database management system', 'A CSS framework'],
    correct: 1,
    explanation: 'React is an open-source JavaScript library for building user interfaces, created by Meta (Facebook).',
  },
  {
    q: 'What does the Virtual DOM do?',
    options: ['Replaces the real DOM entirely', 'Creates a lightweight copy and updates only changed parts', 'Stores data in the browser', 'Manages server-side rendering'],
    correct: 1,
    explanation: 'The Virtual DOM is a lightweight copy of the real DOM. React compares them and updates only the changed parts for efficiency.',
  },
  {
    q: 'What is a React Component?',
    options: ['A CSS class', 'An HTML element', 'A reusable, independent piece of UI', 'A JavaScript variable'],
    correct: 2,
    explanation: 'A component is an independent, reusable piece of UI that can have its own structure, style, logic, and data.',
  },
  {
    q: 'Which type of component is recommended in modern React?',
    options: ['Class Components', 'Functional Components', 'Pure Components', 'Higher-Order Components'],
    correct: 1,
    explanation: 'Functional Components with Hooks are the recommended approach in modern React development.',
  },
  {
    q: 'What is JSX?',
    options: ['A new programming language', 'A syntax extension that lets you write HTML-like code in JavaScript', 'A CSS preprocessor', 'A testing framework'],
    correct: 1,
    explanation: 'JSX (JavaScript XML) is a syntax extension that allows writing HTML-like code inside JavaScript files.',
  },
  {
    q: "In JSX, why do we use 'className' instead of 'class'?",
    options: ["It's a typo in React", "Because 'class' is a reserved keyword in JavaScript", 'To make code longer', 'It works the same either way'],
    correct: 1,
    explanation: "'class' is a reserved keyword in JavaScript (used for ES6 classes), so JSX uses 'className' instead.",
  },
  {
    q: 'What are Props in React?',
    options: ['Internal mutable data', 'Read-only inputs passed from parent to child', 'Global variables', 'CSS properties'],
    correct: 1,
    explanation: 'Props (properties) are read-only inputs passed from a parent component to a child component.',
  },
  {
    q: "What happens when a component's State changes?",
    options: ['Nothing', 'The page reloads', 'The component re-renders', 'The component is deleted'],
    correct: 2,
    explanation: 'When state changes, React re-renders the component to reflect the new data in the UI.',
  },
  {
    q: 'Which Hook is used to add state to a functional component?',
    options: ['useEffect', 'useContext', 'useState', 'useRef'],
    correct: 2,
    explanation: 'useState is the Hook that allows you to add state variables to functional components.',
  },
  {
    q: 'What does useEffect replace in class components?',
    options: ['The render method', 'Lifecycle methods (componentDidMount, etc.)', 'The constructor', 'Props'],
    correct: 1,
    explanation: 'useEffect replaces lifecycle methods like componentDidMount, componentDidUpdate, and componentWillUnmount.',
  },
];

function QuizResult({ score, total, onRetry }) {
  let icon, title, message;
  if (score >= 9) {
    icon = '🏆'; title = 'Outstanding!'; message = 'You have an excellent understanding of React fundamentals!';
  } else if (score >= 7) {
    icon = '🎉'; title = 'Great Job!'; message = 'You have a strong grasp of React concepts. Keep learning!';
  } else if (score >= 5) {
    icon = '👍'; title = 'Good Effort!'; message = "You're on the right track. Review the sections above to improve.";
  } else {
    icon = '📚'; title = 'Keep Studying!'; message = "Review the material above and try again. You'll get there!";
  }

  return (
    <div className="quiz-result glass-card">
      <div className="result-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{message}</p>
      <div className="result-score">
        <span className="score-number">{score}</span>
        <span className="score-total">/ {total}</span>
      </div>
      <button className="btn btn-primary" onClick={onRetry}>
        <i className="fa-solid fa-rotate" /> Try Again
      </button>
    </div>
  );
}

function QuizContainer({ questions, onComplete }) {
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const q = questions[currentQ];
  const progress = ((currentQ + 1) / questions.length) * 100;

  const handleAnswer = (index) => {
    if (answered) return;
    setAnswered(true);
    setSelected(index);

    if (index === q.correct) {
      setScore((s) => s + 1);
      setFeedback({ type: 'correct', text: '✅ Correct! ' + q.explanation });
    } else {
      setFeedback({ type: 'wrong', text: '❌ Incorrect. ' + q.explanation });
    }
  };

  const handleNext = () => {
    if (currentQ < questions.length - 1) {
      setCurrentQ((c) => c + 1);
      setAnswered(false);
      setSelected(null);
      setFeedback(null);
    } else {
      const finalScore = selected === q.correct ? score : score; // score already updated
      onComplete(score + (selected === q.correct && !answered ? 0 : 0)); // score already correct
      onComplete(score);
    }
  };

  return (
    <div className="quiz-container glass-card">
      <div className="quiz-progress">
        <div className="quiz-progress-bar" style={{ width: progress + '%' }} />
      </div>
      <div className="quiz-counter">
        Question {currentQ + 1} / {questions.length}
      </div>
      <div className="quiz-question">{q.q}</div>
      <div className="quiz-options">
        {q.options.map((opt, i) => {
          let className = 'quiz-option';
          if (answered) {
            className += ' disabled';
            if (i === q.correct) className += ' correct';
            if (i === selected && selected !== q.correct) className += ' wrong';
          }
          return (
            <button key={i} className={className} onClick={() => handleAnswer(i)}>
              {opt}
            </button>
          );
        })}
      </div>
      {feedback && (
        <div className={`quiz-feedback show ${feedback.type === 'correct' ? 'correct-fb' : 'wrong-fb'}`}>
          {feedback.text}
        </div>
      )}
      {answered && (
        <button className="btn btn-primary" onClick={handleNext}>
          {currentQ < questions.length - 1 ? (
            <>Next Question <i className="fa-solid fa-arrow-right" /></>
          ) : (
            <><i className="fa-solid fa-flag-checkered" /> See Results</>
          )}
        </button>
      )}
    </div>
  );
}

export default function QuizSection() {
  const [showResult, setShowResult] = useState(false);
  const [finalScore, setFinalScore] = useState(0);
  const [key, setKey] = useState(0);

  const handleComplete = (score) => {
    setFinalScore(score);
    setShowResult(true);
  };

  const handleRetry = () => {
    setShowResult(false);
    setFinalScore(0);
    setKey((k) => k + 1);
  };

  return (
    <section className="content-section alt-bg" id="quiz">
      <div className="section-container">
        <SectionHeader number="07" subtitle="Let's see how much you've learned! Answer all 10 questions.">
          Test Your <span className="gradient-text">Knowledge</span>
        </SectionHeader>

        {!showResult ? (
          <QuizContainer key={key} questions={QUESTIONS} onComplete={handleComplete} />
        ) : (
          <QuizResult score={finalScore} total={QUESTIONS.length} onRetry={handleRetry} />
        )}
      </div>
    </section>
  );
}

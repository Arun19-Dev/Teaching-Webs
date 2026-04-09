// ===== DOM Ready =====
document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initNavbar();
    initScrollReveal();
    initCounterAnimation();
    initVDOMDemo();
    initPropsStateDemo();
    initQuiz();
    initScrollTop();
});

// ===== Background Particles =====
function initParticles() {
    const container = document.getElementById('particles');
    if (!container) return;
    for (let i = 0; i < 30; i++) {
        const p = document.createElement('div');
        p.classList.add('particle');
        const size = Math.random() * 6 + 2;
        p.style.width = size + 'px';
        p.style.height = size + 'px';
        p.style.left = Math.random() * 100 + '%';
        p.style.animationDuration = (Math.random() * 20 + 15) + 's';
        p.style.animationDelay = (Math.random() * 15) + 's';
        const colors = ['#61dafb', '#a78bfa', '#f472b6', '#34d399', '#fbbf24'];
        p.style.background = colors[Math.floor(Math.random() * colors.length)];
        container.appendChild(p);
    }
}

// ===== Navbar =====
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const toggle = document.getElementById('navToggle');
    const links = document.getElementById('navLinks');
    const navLinkEls = document.querySelectorAll('.nav-link');

    // Scroll effect
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    });

    // Mobile toggle
    toggle.addEventListener('click', () => {
        toggle.classList.toggle('active');
        links.classList.toggle('open');
    });

    // Close on link click
    navLinkEls.forEach(link => {
        link.addEventListener('click', () => {
            toggle.classList.remove('active');
            links.classList.remove('open');
        });
    });

    // Active link on scroll
    const sections = document.querySelectorAll('section[id], .hero[id]');
    const observerOptions = { root: null, rootMargin: '-30% 0px -60% 0px', threshold: 0 };
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinkEls.forEach(l => l.classList.remove('active'));
                const activeLink = document.querySelector(`.nav-link[data-section="${entry.target.id}"]`);
                if (activeLink) activeLink.classList.add('active');
            }
        });
    }, observerOptions);
    sections.forEach(s => observer.observe(s));
}

// ===== Scroll Reveal =====
function initScrollReveal() {
    const cards = document.querySelectorAll('.reveal-card');
    const observer = new IntersectionObserver(entries => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => entry.target.classList.add('revealed'), i * 80);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    cards.forEach(c => observer.observe(c));
}

// ===== Counter Animation =====
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number');
    let animated = false;
    const observer = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting && !animated) {
            animated = true;
            counters.forEach(counter => {
                const target = +counter.dataset.target;
                const duration = 1500;
                const start = performance.now();
                function update(now) {
                    const elapsed = now - start;
                    const progress = Math.min(elapsed / duration, 1);
                    const eased = 1 - Math.pow(1 - progress, 3);
                    counter.textContent = Math.round(eased * target);
                    if (progress < 1) requestAnimationFrame(update);
                }
                requestAnimationFrame(update);
            });
        }
    }, { threshold: 0.5 });
    if (counters.length) observer.observe(counters[0].parentElement);
}

// ===== VDOM Demo =====
function initVDOMDemo() {
    const btn = document.getElementById('vdomDemoBtn');
    if (!btn) return;
    let count = 0;
    btn.addEventListener('click', () => {
        count++;
        const oldEl = document.getElementById('counterOld');
        const newEl = document.getElementById('counterNew');
        // Flash animation
        oldEl.textContent = count - 1;
        newEl.textContent = count;
        const highlightOld = oldEl.closest('.dom-node');
        const highlightNew = newEl.closest('.dom-node');
        highlightNew.style.transform = 'scale(1.15)';
        highlightNew.style.boxShadow = '0 0 20px rgba(52, 211, 153, 0.4)';
        setTimeout(() => {
            highlightNew.style.transform = 'scale(1)';
            highlightNew.style.boxShadow = 'none';
        }, 600);
    });
}

// ===== Props & State Interactive Demo =====
function initPropsStateDemo() {
    const nameInput = document.getElementById('demoName');
    const colorSelect = document.getElementById('demoColor');
    const clickBtn = document.getElementById('demoClickBtn');
    const outputName = document.getElementById('demoOutputName');
    const clickCount = document.getElementById('demoClickCount');
    const expName = document.getElementById('expName');
    const expColor = document.getElementById('expColor');
    const expClicks = document.getElementById('expClicks');
    const demoCard = document.getElementById('demoCard');

    if (!nameInput) return;

    let clicks = 0;

    // Set initial color dot
    expColor.style.background = colorSelect.value;

    nameInput.addEventListener('input', () => {
        outputName.textContent = nameInput.value || 'Student';
        expName.textContent = nameInput.value || 'Student';
    });

    colorSelect.addEventListener('change', () => {
        const color = colorSelect.value;
        demoCard.style.borderColor = color;
        demoCard.style.background = color + '12';
        clickBtn.style.background = `linear-gradient(135deg, ${color}, ${color}cc)`;
        expColor.style.background = color;
    });

    clickBtn.addEventListener('click', () => {
        clicks++;
        clickCount.textContent = clicks;
        expClicks.textContent = clicks;
        // Ripple animation
        clickBtn.style.transform = 'scale(0.95)';
        setTimeout(() => clickBtn.style.transform = 'scale(1)', 150);
    });
}

// ===== Quiz =====
function initQuiz() {
    const questions = [
        {
            q: "What is React?",
            options: ["A programming language", "A JavaScript library for building UIs", "A database management system", "A CSS framework"],
            correct: 1,
            explanation: "React is an open-source JavaScript library for building user interfaces, created by Meta (Facebook)."
        },
        {
            q: "What does the Virtual DOM do?",
            options: ["Replaces the real DOM entirely", "Creates a lightweight copy and updates only changed parts", "Stores data in the browser", "Manages server-side rendering"],
            correct: 1,
            explanation: "The Virtual DOM is a lightweight copy of the real DOM. React compares them and updates only the changed parts for efficiency."
        },
        {
            q: "What is a React Component?",
            options: ["A CSS class", "An HTML element", "A reusable, independent piece of UI", "A JavaScript variable"],
            correct: 2,
            explanation: "A component is an independent, reusable piece of UI that can have its own structure, style, logic, and data."
        },
        {
            q: "Which type of component is recommended in modern React?",
            options: ["Class Components", "Functional Components", "Pure Components", "Higher-Order Components"],
            correct: 1,
            explanation: "Functional Components with Hooks are the recommended approach in modern React development."
        },
        {
            q: "What is JSX?",
            options: ["A new programming language", "A syntax extension that lets you write HTML-like code in JavaScript", "A CSS preprocessor", "A testing framework"],
            correct: 1,
            explanation: "JSX (JavaScript XML) is a syntax extension that allows writing HTML-like code inside JavaScript files."
        },
        {
            q: "In JSX, why do we use 'className' instead of 'class'?",
            options: ["It's a typo in React", "Because 'class' is a reserved keyword in JavaScript", "To make code longer", "It works the same either way"],
            correct: 1,
            explanation: "'class' is a reserved keyword in JavaScript (used for ES6 classes), so JSX uses 'className' instead."
        },
        {
            q: "What are Props in React?",
            options: ["Internal mutable data", "Read-only inputs passed from parent to child", "Global variables", "CSS properties"],
            correct: 1,
            explanation: "Props (properties) are read-only inputs passed from a parent component to a child component."
        },
        {
            q: "What happens when a component's State changes?",
            options: ["Nothing", "The page reloads", "The component re-renders", "The component is deleted"],
            correct: 2,
            explanation: "When state changes, React re-renders the component to reflect the new data in the UI."
        },
        {
            q: "Which Hook is used to add state to a functional component?",
            options: ["useEffect", "useContext", "useState", "useRef"],
            correct: 2,
            explanation: "useState is the Hook that allows you to add state variables to functional components."
        },
        {
            q: "What does useEffect replace in class components?",
            options: ["The render method", "Lifecycle methods (componentDidMount, etc.)", "The constructor", "Props"],
            correct: 1,
            explanation: "useEffect replaces lifecycle methods like componentDidMount, componentDidUpdate, and componentWillUnmount."
        }
    ];

    let currentQ = 0;
    let score = 0;
    let answered = false;

    const container = document.getElementById('quizContainer');
    const resultDiv = document.getElementById('quizResult');
    const questionEl = document.getElementById('quizQuestion');
    const optionsEl = document.getElementById('quizOptions');
    const feedbackEl = document.getElementById('quizFeedback');
    const nextBtn = document.getElementById('quizNextBtn');
    const progressBar = document.getElementById('quizProgressBar');
    const currentEl = document.getElementById('quizCurrent');
    const retryBtn = document.getElementById('quizRetryBtn');

    if (!container) return;

    function renderQuestion() {
        answered = false;
        const q = questions[currentQ];
        questionEl.textContent = q.q;
        currentEl.textContent = currentQ + 1;
        progressBar.style.width = ((currentQ + 1) / questions.length * 100) + '%';
        feedbackEl.classList.remove('show', 'correct-fb', 'wrong-fb');
        nextBtn.style.display = 'none';
        optionsEl.innerHTML = '';

        q.options.forEach((opt, i) => {
            const btn = document.createElement('button');
            btn.className = 'quiz-option';
            btn.textContent = opt;
            btn.addEventListener('click', () => handleAnswer(i, btn));
            optionsEl.appendChild(btn);
        });
    }

    function handleAnswer(selected, btn) {
        if (answered) return;
        answered = true;
        const q = questions[currentQ];
        const allBtns = optionsEl.querySelectorAll('.quiz-option');

        allBtns.forEach((b, i) => {
            b.classList.add('disabled');
            if (i === q.correct) b.classList.add('correct');
        });

        if (selected === q.correct) {
            score++;
            btn.classList.add('correct');
            feedbackEl.textContent = '✅ Correct! ' + q.explanation;
            feedbackEl.className = 'quiz-feedback show correct-fb';
        } else {
            btn.classList.add('wrong');
            feedbackEl.textContent = '❌ Incorrect. ' + q.explanation;
            feedbackEl.className = 'quiz-feedback show wrong-fb';
        }

        if (currentQ < questions.length - 1) {
            nextBtn.style.display = 'inline-flex';
            nextBtn.textContent = 'Next Question >';
        } else {
            nextBtn.style.display = 'inline-flex';
            nextBtn.innerHTML = '<i class="fa-solid fa-flag-checkered"></i> See Results';
        }
    }

    nextBtn.addEventListener('click', () => {
        currentQ++;
        if (currentQ < questions.length) {
            renderQuestion();
        } else {
            showResults();
        }
    });

    function showResults() {
        container.style.display = 'none';
        resultDiv.style.display = 'block';
        const scoreEl = document.getElementById('resultScore');
        const titleEl = document.getElementById('resultTitle');
        const msgEl = document.getElementById('resultMessage');
        const iconEl = document.getElementById('resultIcon');

        scoreEl.textContent = score;

        if (score >= 9) {
            iconEl.textContent = '🏆';
            titleEl.textContent = 'Outstanding!';
            msgEl.textContent = 'You have an excellent understanding of React fundamentals!';
        } else if (score >= 7) {
            iconEl.textContent = '🎉';
            titleEl.textContent = 'Great Job!';
            msgEl.textContent = 'You have a strong grasp of React concepts. Keep learning!';
        } else if (score >= 5) {
            iconEl.textContent = '👍';
            titleEl.textContent = 'Good Effort!';
            msgEl.textContent = 'You\'re on the right track. Review the sections above to improve.';
        } else {
            iconEl.textContent = '📚';
            titleEl.textContent = 'Keep Studying!';
            msgEl.textContent = 'Review the material above and try again. You\'ll get there!';
        }
    }

    retryBtn.addEventListener('click', () => {
        currentQ = 0;
        score = 0;
        container.style.display = 'block';
        resultDiv.style.display = 'none';
        renderQuestion();
    });

    renderQuestion();
}

// ===== Scroll to Top =====
function initScrollTop() {
    const btn = document.getElementById('scrollTopBtn');
    if (!btn) return;
    window.addEventListener('scroll', () => {
        btn.classList.toggle('visible', window.scrollY > 500);
    });
    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

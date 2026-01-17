// Reuse ErrorBoundary
class ErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { hasError: false }; }
  static getDerivedStateFromError(error) { return { hasError: true }; }
  componentDidCatch(error, errorInfo) { console.error(error); }
  render() { if (this.state.hasError) return <div>Error...</div>; return this.props.children; }
}

function QuizApp() {
    const [questions, setQuestions] = React.useState([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = React.useState(0);
    const [selectedOption, setSelectedOption] = React.useState(null);
    const [score, setScore] = React.useState(0);
    const [isFinished, setIsFinished] = React.useState(false);
    const [startTime, setStartTime] = React.useState(Date.now());
    const [duration, setDuration] = React.useState(0);
    const [user, setUser] = React.useState('');
    const [subject, setSubject] = React.useState(null);

    React.useEffect(() => {
        const currentUser = Storage.getCurrentUser();
        const currentSubjectId = Storage.getCurrentSubject();
        
        if (!currentUser) {
            window.location.href = 'index.html';
            return;
        }

        if (!currentSubjectId) {
            // If no subject selected, go back to selection
            window.location.href = 'subjects.html';
            return;
        }

        // Use new randomizer function
        const randomQuestions = getQuestions(currentSubjectId, 10);
        
        if (randomQuestions.length === 0) {
             window.location.href = 'subjects.html';
             return;
        }

        setUser(currentUser);
        setQuestions(randomQuestions);
        setSubject(SUBJECTS.find(s => s.id === currentSubjectId));
        setStartTime(Date.now());
    }, []);

    // Timer effect
    React.useEffect(() => {
        if (isFinished || questions.length === 0) return;
        
        const interval = setInterval(() => {
            const now = Date.now();
            setDuration(Math.floor((now - startTime) / 1000));
        }, 1000);
        
        return () => clearInterval(interval);
    }, [startTime, isFinished, questions.length]);

    const handleOptionSelect = (index) => {
        setSelectedOption(index);
    };

    const handleNext = () => {
        const currentQuestion = questions[currentQuestionIndex];
        let newScore = score;
        if (selectedOption === currentQuestion.correctAnswer) {
            newScore = score + 1;
            setScore(newScore);
        }

        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
            setSelectedOption(null);
        } else {
            // Finish
            setIsFinished(true);
            const finalDuration = Math.floor((Date.now() - startTime) / 1000);
            Storage.saveResult(user, subject.id, subject.name, newScore, questions.length, finalDuration);
        }
    };

    const formatTime = (seconds) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    };

    if (questions.length === 0) return <div className="min-h-screen bg-[var(--bg-color)] flex items-center justify-center"><div className="icon-loader animate-spin text-4xl text-[var(--primary-color)]"></div></div>;

    if (isFinished) {
        return (
            <div className="min-h-screen bg-[var(--bg-color)] flex flex-col pb-12" data-name="quiz-result" data-file="quiz-app.js">
                <Header />
                <main className="flex-1 max-w-2xl mx-auto w-full p-4 flex items-center justify-center mb-8">
                    <div className="card w-full p-8 text-center animate-pop-in border-t-4 border-t-yellow-400">
                        <div className="w-24 h-24 bg-yellow-100 dark:bg-yellow-900/30 rounded-full flex items-center justify-center mx-auto mb-6 text-yellow-500 animate-bounce">
                            <div className="icon-trophy text-5xl drop-shadow-sm"></div>
                        </div>
                        <h2 className="text-3xl font-bold mb-2 text-gray-800 dark:text-white">Hebat, {user}!</h2>
                        <p className="text-gray-500 dark:text-gray-400 mb-8">Kamu telah menyelesaikan kuis <span className="font-bold text-[var(--primary-color)]">{subject.name}</span>.</p>
                        
                        <div className="grid grid-cols-2 gap-4 mb-8">
                            <div className="bg-indigo-50 dark:bg-slate-700/50 p-4 rounded-xl animate-scale-in delay-100">
                                <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Skor Kamu</p>
                                <p className="text-3xl font-bold text-[var(--primary-color)]">{score} / {questions.length}</p>
                            </div>
                            <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-xl animate-scale-in delay-200">
                                <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Waktu</p>
                                <p className="text-3xl font-bold text-green-600 dark:text-green-400">{formatTime(duration)}</p>
                            </div>
                        </div>

                        <div className="flex flex-col gap-3">
                            <button onClick={() => window.location.href = 'dashboard.html'} className="btn btn-primary w-full animate-slide-up delay-300">
                                <div className="icon-list-ordered"></div>
                                Lihat Peringkat
                            </button>
                            <button onClick={() => window.location.href = 'subjects.html'} className="btn btn-secondary w-full animate-slide-up delay-500">
                                <div className="icon-layout-grid"></div>
                                Pilih Pelajaran Lain
                            </button>
                        </div>
                    </div>
                </main>
                <Footer />
                <ChatBot />
            </div>
        );
    }

    const currentQuestion = questions[currentQuestionIndex];
    const progress = ((currentQuestionIndex) / questions.length) * 100;

    return (
        <div className="min-h-screen bg-[var(--bg-color)] flex flex-col overflow-x-hidden pb-12" data-name="quiz-game" data-file="quiz-app.js">
            <Header />
            <main className="flex-1 max-w-2xl mx-auto w-full p-4 pb-24">
                
                {/* Stats Bar */}
                <div className="flex flex-wrap items-center justify-between mb-6 animate-fade-in-up gap-3">
                    <div className="flex items-center gap-2 bg-white dark:bg-slate-800 px-4 py-2 rounded-2xl shadow-sm text-gray-600 dark:text-gray-300 font-bold border border-gray-100 dark:border-slate-700">
                        <div className="icon-clock text-[var(--primary-color)] animate-pulse-slow"></div>
                        {formatTime(duration)}
                    </div>
                    <div className="flex items-center gap-2">
                        <span className={`px-4 py-1.5 rounded-2xl text-sm font-bold text-white ${subject.color} shadow-lg shadow-${subject.color}/30 animate-pop-in`}>
                            {subject.name}
                        </span>
                        <div className="bg-white dark:bg-slate-800 px-3 py-1.5 rounded-2xl text-gray-500 dark:text-gray-400 font-bold border border-gray-100 dark:border-slate-700 text-sm">
                            {currentQuestionIndex + 1} / {questions.length}
                        </div>
                    </div>
                </div>

                {/* Progress Bar */}
                <div className="h-3 w-full bg-gray-200 dark:bg-slate-700 rounded-full mb-8 overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[var(--primary-color)] to-purple-400 transition-all duration-700 ease-out rounded-full shadow-[0_0_10px_rgba(99,102,241,0.5)]" style={{width: `${progress}%`}}></div>
                </div>

                {/* Question Card */}
                <div key={currentQuestionIndex} className="card p-6 sm:p-10 mb-8 animate-slide-up ring-4 ring-white/50 dark:ring-white/5">
                    <h2 className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-gray-100 mb-8 leading-relaxed">
                        {currentQuestion.question}
                    </h2>
                    
                    <div className="space-y-3">
                        {currentQuestion.options.map((option, idx) => (
                            <button
                                key={idx}
                                onClick={() => handleOptionSelect(idx)}
                                className={`option-btn group ${selectedOption === idx ? 'selected' : ''} animate-slide-up`}
                                style={{animationDelay: `${idx * 75}ms`}}
                            >
                                <span className={`inline-flex items-center justify-center w-10 h-10 rounded-xl mr-3 font-bold transition-all duration-300 ${selectedOption === idx ? 'bg-[var(--primary-color)] text-white scale-110 shadow-lg shadow-indigo-500/30' : 'bg-gray-100 dark:bg-slate-700 text-gray-500 dark:text-gray-400 group-hover:bg-indigo-100 dark:group-hover:bg-slate-600'}`}>
                                    {String.fromCharCode(65 + idx)}
                                </span>
                                <span className="flex-1">{option}</span>
                                {selectedOption === idx && <div className="icon-circle-check-2 text-[var(--primary-color)] animate-pop-in"></div>}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Action */}
                <div className="flex justify-end">
                    <button 
                        onClick={handleNext} 
                        disabled={selectedOption === null}
                        className={`btn w-full sm:w-auto text-lg ${selectedOption === null ? 'bg-gray-200 dark:bg-slate-800 text-gray-400 cursor-not-allowed' : 'btn-primary animate-bounce-slight'}`}
                    >
                        {currentQuestionIndex === questions.length - 1 ? 'Selesai & Lihat Skor' : 'Lanjut Soal Berikutnya'}
                        <div className={`icon-arrow-right ${selectedOption !== null ? 'animate-pulse' : ''}`}></div>
                    </button>
                </div>
            </main>
            <ChatBot />
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <ErrorBoundary>
        <QuizApp />
    </ErrorBoundary>
);
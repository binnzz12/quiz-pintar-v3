// Reuse ErrorBoundary
class ErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { hasError: false }; }
  static getDerivedStateFromError(error) { return { hasError: true }; }
  componentDidCatch(error, errorInfo) { console.error(error); }
  render() { if (this.state.hasError) return <div>Error...</div>; return this.props.children; }
}

function SubjectsApp() {
    const [user, setUser] = React.useState('');

    React.useEffect(() => {
        const currentUser = Storage.getCurrentUser();
        if (!currentUser) {
            window.location.href = 'index.html';
        }
        setUser(currentUser);
    }, []);

    const handleSubjectSelect = (subjectId) => {
        Storage.setCurrentSubject(subjectId);
        window.location.href = 'quiz.html';
    };

    return (
        <div className="min-h-screen flex flex-col pb-12" data-name="subjects-page" data-file="subjects-app.js">
            <Header />
            <main className="flex-1 max-w-4xl mx-auto w-full p-4 mb-8">
                <div className="text-center mb-10 mt-6 animate-fade-in-up relative">
                     <div className="absolute -top-10 left-10 text-indigo-200 dark:text-slate-700 animate-float opacity-50 hidden md:block">
                        <div className="icon-shapes text-6xl"></div>
                    </div>
                    <div className="absolute top-0 right-10 text-yellow-300 dark:text-slate-700 animate-spin-slow opacity-30 hidden md:block">
                        <div className="icon-sun text-5xl"></div>
                    </div>

                    <h1 className="text-3xl sm:text-4xl font-black text-gray-800 dark:text-gray-100 mb-2 tracking-tight">Mau Belajar Apa Hari Ini?</h1>
                    <p className="text-gray-500 dark:text-gray-400 text-lg">Pilih topik yang kamu sukai ya, <span className="text-[var(--primary-color)] font-bold">{user}</span>!</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 pb-24 px-1">
                    {SUBJECTS.map((subject, index) => (
                        <div 
                            key={subject.id} 
                            className={`card p-5 sm:p-6 flex flex-row sm:flex-col items-center sm:items-start gap-5 sm:gap-6 group animate-scale-in cursor-pointer hover:border-${subject.color.split('-')[1]}-300 dark:hover:border-slate-500 hover:shadow-xl hover:-translate-y-2 transition-all duration-300`}
                            style={{animationDelay: `${index * 100}ms`}}
                            onClick={() => handleSubjectSelect(subject.id)}
                        >
                            <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center shadow-lg ${subject.color} text-white transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 shadow-${subject.color}/40`}>
                                <div className={`${subject.icon} text-3xl sm:text-4xl drop-shadow-sm`}></div>
                            </div>
                            <div className="flex-1">
                                <h3 className={`text-xl sm:text-2xl font-bold mb-1 ${subject.textColor} dark:text-white group-hover:translate-x-1 transition-transform`}>{subject.name}</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400 font-medium leading-tight">{subject.description}</p>
                                <div className="mt-3 hidden sm:flex items-center text-sm font-bold text-gray-400 dark:text-gray-500 group-hover:text-[var(--primary-color)] dark:group-hover:text-indigo-300 transition-colors opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 duration-300">
                                    Mulai Kuis <div className="icon-arrow-right ml-2 w-4 h-4 animate-bounce-slight"></div>
                                </div>
                            </div>
                            <div className="sm:hidden text-gray-300 group-hover:text-[var(--primary-color)] transition-colors">
                                <div className="icon-chevron-right text-2xl"></div>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
            <Footer />
            <ChatBot />
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <ErrorBoundary>
        <SubjectsApp />
    </ErrorBoundary>
);
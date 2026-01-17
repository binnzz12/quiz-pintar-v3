// Reuse ErrorBoundary
class ErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { hasError: false }; }
  static getDerivedStateFromError(error) { return { hasError: true }; }
  componentDidCatch(error, errorInfo) { console.error(error); }
  render() { if (this.state.hasError) return <div>Error...</div>; return this.props.children; }
}

function DashboardApp() {
    const [rankings, setRankings] = React.useState([]);

    React.useEffect(() => {
        setRankings(Storage.getRankings());
    }, []);

    const formatTime = (seconds) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}m ${s}d`;
    };

    const getRankStyle = (index) => {
        if (index === 0) return 'bg-yellow-400 text-white shadow-yellow-200';
        if (index === 1) return 'bg-gray-300 text-gray-700 shadow-gray-200';
        if (index === 2) return 'bg-amber-600 text-white shadow-amber-200';
        return 'bg-indigo-50 dark:bg-slate-700 text-[var(--primary-color)] dark:text-indigo-300';
    };

    const getRankIcon = (index) => {
        if (index === 0) return 'icon-crown';
        if (index === 1) return 'icon-medal';
        if (index === 2) return 'icon-medal';
        return 'icon-star'; // generic icon for others
    };

    return (
        <div className="min-h-screen flex flex-col overflow-x-hidden pb-12" data-name="dashboard" data-file="dashboard-app.js">
            <Header />
            <main className="flex-1 max-w-4xl mx-auto w-full p-4 mb-8">
                <div className="text-center mb-8 mt-4 animate-fade-in-up">
                    <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-2">Papan Peringkat Juara</h1>
                    <p className="text-gray-500 dark:text-gray-400">Siapa yang paling pintar dan cepat?</p>
                </div>

                {/* Desktop/Tablet Table View (Hidden on Mobile) */}
                <div className="card p-0 overflow-hidden hidden sm:block animate-slide-up">
                    <div className="bg-indigo-50 dark:bg-slate-700/50 p-4 border-b border-indigo-100 dark:border-slate-700 flex justify-between items-center text-sm font-bold text-indigo-900 dark:text-indigo-300 uppercase tracking-wider">
                        <div className="pl-4 w-1/3">Peringkat & Nama</div>
                        <div className="w-1/3 text-left">Asal Sekolah</div>
                        <div className="flex gap-8 pr-4 w-1/3 justify-end">
                            <span className="w-20 text-center">Skor</span>
                            <span className="w-20 text-center">Waktu</span>
                        </div>
                    </div>
                    
                    <div className="divide-y divide-gray-100 dark:divide-slate-700">
                        {rankings.length === 0 ? (
                            <div className="p-12 text-center text-gray-400 dark:text-gray-500 animate-fade-in-up">
                                <div className="icon-clipboard-x text-5xl mx-auto mb-4 opacity-50"></div>
                                <p>Belum ada data peringkat.</p>
                                <a href="index.html" className="text-[var(--primary-color)] font-bold hover:underline mt-2 inline-block">Jadilah yang pertama!</a>
                            </div>
                        ) : (
                            rankings.map((rank, index) => (
                                <div 
                                    key={index} 
                                    className="flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-all hover:scale-[1.01] animate-slide-up"
                                    style={{animationDelay: `${index * 50}ms`}}
                                >
                                    <div className="flex items-center gap-4 w-1/3">
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-bold shadow-sm ${getRankStyle(index)}`}>
                                            {index < 3 ? <div className={getRankIcon(index)}></div> : index + 1}
                                        </div>
                                        <div className="min-w-0">
                                            <p className="font-bold text-gray-800 dark:text-gray-200 text-lg truncate">{rank.user}</p>
                                            <div className="flex items-center gap-2 mt-1">
                                                {rank.subjectName && (
                                                    <span className="text-[10px] uppercase font-bold bg-gray-200 dark:bg-slate-600 text-gray-600 dark:text-gray-300 px-2 py-0.5 rounded-full whitespace-nowrap">
                                                        {rank.subjectName}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div className="w-1/3 text-left">
                                        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                                            <div className="icon-school text-xs opacity-50 flex-shrink-0"></div>
                                            <span className="text-sm font-medium truncate">{rank.school || '-'}</span>
                                        </div>
                                    </div>

                                    <div className="flex gap-8 w-1/3 justify-end">
                                        <div className="w-20 text-center">
                                            <span className="font-bold text-[var(--primary-color)] text-xl">{rank.score}</span>
                                            <span className="text-xs text-gray-400 dark:text-gray-500 block">/ {rank.totalQuestions}</span>
                                        </div>
                                        <div className="w-20 text-center flex flex-col justify-center">
                                            <span className="font-bold text-green-600 dark:text-green-400">{formatTime(rank.durationSeconds)}</span>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* Mobile Card View (Shown ONLY on Mobile) */}
                <div className="sm:hidden space-y-4 pb-20">
                    {rankings.length === 0 ? (
                        <div className="p-8 text-center text-gray-400 dark:text-gray-500 card">
                            <div className="icon-clipboard-x text-4xl mx-auto mb-4 opacity-50"></div>
                            <p>Belum ada data.</p>
                        </div>
                    ) : (
                        rankings.map((rank, index) => (
                            <div 
                                key={index} 
                                className="card p-4 flex items-center gap-4 animate-scale-in"
                                style={{animationDelay: `${index * 50}ms`}}
                            >
                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 font-bold shadow-md text-xl ${getRankStyle(index)}`}>
                                    {index < 3 ? <div className={getRankIcon(index)}></div> : index + 1}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-start">
                                        <p className="font-bold text-gray-800 dark:text-gray-200 text-lg truncate">{rank.user}</p>
                                        <span className="font-black text-[var(--primary-color)] text-lg">{rank.score}<span className="text-xs text-gray-400 font-normal">/{rank.totalQuestions}</span></span>
                                    </div>
                                    <div className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1 mb-1 truncate">
                                        <div className="icon-school w-3 h-3"></div> {rank.school || '-'}
                                    </div>
                                    <div className="flex items-center justify-between mt-2">
                                        <span className="text-[10px] uppercase font-bold bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-gray-300 px-2 py-0.5 rounded-full">
                                            {rank.subjectName}
                                        </span>
                                        <div className="flex items-center gap-1 text-xs font-bold text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-2 py-0.5 rounded-full">
                                            <div className="icon-clock w-3 h-3"></div>
                                            {formatTime(rank.durationSeconds)}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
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
        <DashboardApp />
    </ErrorBoundary>
);
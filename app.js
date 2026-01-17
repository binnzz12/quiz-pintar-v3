// Important: DO NOT remove this `ErrorBoundary` component.
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-slate-900">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Terjadi Kesalahan</h1>
            <p className="text-gray-600 dark:text-gray-400 mb-4">Maaf, terjadi kesalahan tak terduga.</p>
            <button
              onClick={() => window.location.reload()}
              className="btn btn-primary"
            >
              Muat Ulang
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function LoginApp() {
    const [name, setName] = React.useState('');
    const [school, setSchool] = React.useState('');
    const [error, setError] = React.useState('');

    React.useEffect(() => {
        // If already logged in, redirect to subjects selection
        if (Storage.getCurrentUser()) {
            window.location.href = 'subjects.html';
        }
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name.trim()) {
            setError('Silakan masukkan namamu dulu ya!');
            return;
        }
        if (!school.trim()) {
            setError('Jangan lupa isi asal sekolahmu juga!');
            return;
        }
        Storage.setCurrentUser(name.trim(), school.trim());
        window.location.href = 'subjects.html';
    };

    return (
        <div className="min-h-screen flex flex-col overflow-hidden pb-12" data-name="login-page" data-file="app.js">
            <Header />

            <div className="flex-1 flex flex-col items-center justify-center p-4 relative min-h-[calc(100vh-140px)]">
                 {/* Decorative Background Elements */}
                <div className="absolute top-20 left-10 w-32 h-32 bg-purple-200 dark:bg-purple-900/20 rounded-full blur-3xl animate-pulse-slow"></div>
                <div className="absolute bottom-20 right-10 w-40 h-40 bg-indigo-200 dark:bg-indigo-900/20 rounded-full blur-3xl animate-pulse-slow delay-500"></div>

                <div className="text-center mb-10 animate-fade-in-up relative z-10">
                    {/* Decorative floating elements */}
                    <div className="absolute -left-12 top-0 text-yellow-400 animate-float opacity-60 hidden sm:block">
                        <div className="icon-star text-4xl"></div>
                    </div>
                    <div className="absolute -right-12 bottom-0 text-pink-400 animate-float-delayed opacity-60 hidden sm:block">
                        <div className="icon-heart text-4xl"></div>
                    </div>

                    <div className="inline-flex items-center justify-center w-28 h-28 bg-gradient-to-br from-[var(--primary-color)] to-[var(--primary-dark)] text-white rounded-[2rem] shadow-2xl shadow-indigo-500/30 mb-6 rotate-3 hover:rotate-6 transition-all duration-500 cursor-pointer animate-float hover:scale-110">
                        <div className="icon-book-open text-5xl drop-shadow-md"></div>
                    </div>
                    <h1 className="text-5xl sm:text-6xl font-black text-gray-800 dark:text-white tracking-tight mb-2 animate-pop-in delay-100">
                        Kuis<span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">Pintar</span>
                    </h1>
                    <p className="text-xl text-gray-500 dark:text-gray-400 font-medium animate-slide-up delay-200">Belajar Seru, Jadi Juara!</p>
                </div>

                <div className="card w-full max-w-md p-8 sm:p-10 backdrop-blur-xl animate-slide-up delay-300 border-t-4 border-t-[var(--primary-color)] z-10">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-1">
                            <label className="block text-sm font-bold text-gray-600 dark:text-gray-300 mb-2 uppercase tracking-wide ml-1">Siapa namamu?</label>
                            <div className="relative group transform transition-all duration-300 focus-within:scale-[1.02]">
                                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-indigo-300 dark:text-slate-500 group-focus-within:text-[var(--primary-color)] transition-colors">
                                    <div className="icon-user text-xl"></div>
                                </div>
                                <input
                                    type="text"
                                    className="input-field pl-14"
                                    placeholder="Tulis nama panggilanmu..."
                                    value={name}
                                    onChange={(e) => {
                                        setName(e.target.value);
                                        setError('');
                                    }}
                                />
                            </div>
                        </div>

                        <div className="space-y-1 animate-slide-up delay-100">
                            <label className="block text-sm font-bold text-gray-600 dark:text-gray-300 mb-2 uppercase tracking-wide ml-1">Asal Sekolah</label>
                            <div className="relative group transform transition-all duration-300 focus-within:scale-[1.02]">
                                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-indigo-300 dark:text-slate-500 group-focus-within:text-[var(--primary-color)] transition-colors">
                                    <div className="icon-school text-xl"></div>
                                </div>
                                <input
                                    type="text"
                                    className="input-field pl-14"
                                    placeholder="Contoh: SD Negeri 1..."
                                    value={school}
                                    onChange={(e) => {
                                        setSchool(e.target.value);
                                        setError('');
                                    }}
                                />
                            </div>
                            {error && <p className="text-rose-500 text-sm mt-3 flex items-center gap-1.5 font-bold animate-bounce-slight bg-rose-50 dark:bg-rose-900/20 p-2 rounded-lg border border-rose-100 dark:border-rose-800"><span className="icon-circle-alert w-4 h-4"></span> {error}</p>}
                        </div>

                        <button type="submit" className="btn btn-primary w-full text-lg py-4 shadow-xl shadow-indigo-500/20 hover:shadow-indigo-500/40 hover:-translate-y-1 animate-slide-up delay-200">
                            Mulai Petualangan
                            <div className="icon-rocket animate-bounce-slight"></div>
                        </button>
                    </form>
                </div>
                
                <div className="mt-6 text-center z-10">
                    <a href="dashboard.html" className="text-gray-500 dark:text-gray-400 font-bold hover:text-[var(--primary-color)] transition-all flex items-center gap-2 justify-center py-3 px-6 rounded-2xl hover:bg-white/50 dark:hover:bg-slate-800/50 hover:scale-105 active:scale-95 animate-fade-in-up delay-500 group">
                        <div className="icon-trophy group-hover:text-yellow-500 transition-colors"></div>
                        Lihat Papan Peringkat
                    </a>
                </div>
            </div>
            <Footer />
            <ChatBot />
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <LoginApp />
  </ErrorBoundary>
);
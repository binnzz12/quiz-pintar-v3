function ChatBot() {
    const [isOpen, setIsOpen] = React.useState(false);
    const [messages, setMessages] = React.useState([
        { type: 'bot', text: 'Halo! 👋 Aku asisten KuisPintar. Ada yang bisa aku bantu?' }
    ]);
    const messagesEndRef = React.useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    React.useEffect(() => {
        if (isOpen) {
            scrollToBottom();
            // Prevent body scroll when chat is open on mobile
            if (window.innerWidth < 640) {
                document.body.style.overflow = 'hidden';
            }
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [messages, isOpen]);

    const handleOption = (option) => {
        // Add user selection
        setMessages(prev => [...prev, { type: 'user', text: option }]);

        // Bot response logic
        setTimeout(() => {
            let botResponse = [];
            
            if (option === 'Cara Main') {
                botResponse = [
                    { type: 'bot', text: 'Gampang banget kok! Ikuti langkah ini ya:' },
                    { type: 'bot', text: '1️⃣ Masukkan namamu di halaman depan.\n2️⃣ Pilih mata pelajaran yang kamu suka.\n3️⃣ Jawab 10 soal secepat mungkin.\n4️⃣ Cek posisimu di papan peringkat!' }
                ];
            } else if (option === 'Lapor Bug/Masalah') {
                botResponse = [
                    { type: 'bot', text: 'Waduh, nemu error ya? Maaf ya! 😔' },
                    { type: 'bot', text: 'Silakan hubungi Admin via WhatsApp di nomor ini untuk perbaikan:' },
                    { type: 'bot', text: '+6285330105729', isContact: true }
                ];
            }

            setMessages(prev => [...prev, ...botResponse]);
        }, 500);
    };

    return (
        <React.Fragment>
            {/* Mobile Overlay Background when open */}
            {isOpen && (
                <div 
                    className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 sm:hidden animate-fade-in"
                    onClick={() => setIsOpen(false)}
                ></div>
            )}

            <div className={`fixed z-50 flex flex-col items-start transition-all duration-300 ${isOpen ? 'bottom-0 left-0 sm:bottom-24 sm:left-6 w-full sm:w-auto' : 'bottom-14 left-4 sm:left-6'}`}>
                
                {/* Chat Window */}
                {isOpen && (
                    <div className="w-full sm:w-80 h-[80vh] sm:h-auto sm:max-h-[500px] bg-white dark:bg-slate-800 rounded-t-3xl sm:rounded-2xl shadow-2xl overflow-hidden border-t sm:border border-gray-100 dark:border-slate-700 animate-slide-up flex flex-col">
                        {/* Header */}
                        <div className="bg-[var(--primary-color)] p-4 flex items-center justify-between text-white shrink-0">
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                                    <div className="icon-bot"></div>
                                </div>
                                <div>
                                    <span className="font-bold block text-sm">Bantuan Kuis</span>
                                    <span className="text-[10px] opacity-80 flex items-center gap-1">
                                        <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span> Online
                                    </span>
                                </div>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-2 rounded-full transition-colors">
                                <div className="icon-chevron-down sm:icon-x w-5 h-5"></div>
                            </button>
                        </div>

                        {/* Messages Area */}
                        <div className="flex-1 p-4 overflow-y-auto bg-gray-50 dark:bg-slate-900/50 space-y-3 scroll-smooth">
                            {messages.map((msg, idx) => (
                                <div key={idx} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'} animate-slide-in`}>
                                    {msg.type === 'bot' && (
                                        <div className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center mr-2 self-end mb-1 shrink-0">
                                            <div className="icon-bot text-xs text-[var(--primary-color)]"></div>
                                        </div>
                                    )}
                                    <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-line shadow-sm ${
                                        msg.type === 'user' 
                                            ? 'bg-[var(--primary-color)] text-white rounded-br-none' 
                                            : 'bg-white dark:bg-slate-700 text-gray-700 dark:text-gray-200 rounded-bl-none border border-gray-100 dark:border-slate-600'
                                    }`}>
                                        {msg.text}
                                        {msg.isContact && (
                                            <a href="https://wa.me/6285330105729" target="_blank" className="block mt-3 bg-[#25D366] text-white text-center py-2.5 rounded-xl font-bold hover:bg-[#128C7E] transition-colors flex items-center justify-center gap-2 shadow-lg shadow-green-100 dark:shadow-none no-underline">
                                                <div className="icon-message-circle"></div> Chat WhatsApp
                                            </a>
                                        )}
                                    </div>
                                </div>
                            ))}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Options Area */}
                        <div className="p-3 bg-white dark:bg-slate-800 border-t border-gray-100 dark:border-slate-700 grid grid-cols-2 gap-2 shrink-0 pb-safe">
                            <button 
                                onClick={() => handleOption('Cara Main')}
                                className="px-3 py-3 bg-indigo-50 dark:bg-slate-700 text-[var(--primary-color)] dark:text-indigo-300 rounded-xl text-xs font-bold hover:bg-indigo-100 dark:hover:bg-slate-600 transition-colors flex items-center justify-center gap-1 active:scale-95"
                            >
                                <div className="icon-gamepad-2"></div> Cara Main
                            </button>
                            <button 
                                onClick={() => handleOption('Lapor Bug/Masalah')}
                                className="px-3 py-3 bg-rose-50 dark:bg-slate-700 text-rose-500 dark:text-rose-400 rounded-xl text-xs font-bold hover:bg-rose-100 dark:hover:bg-slate-600 transition-colors flex items-center justify-center gap-1 active:scale-95"
                            >
                                <div className="icon-bug"></div> Lapor Bug
                            </button>
                        </div>
                    </div>
                )}

                {/* Toggle Button */}
                {!isOpen && (
                    <button 
                        onClick={() => setIsOpen(true)}
                        className="w-14 h-14 bg-[var(--primary-color)] hover:bg-[var(--primary-dark)] text-white rounded-full shadow-lg shadow-indigo-200 dark:shadow-none transition-all duration-300 hover:scale-110 flex items-center justify-center relative group active:scale-90"
                    >
                        <div className="icon-message-square-text text-2xl animate-pop-in"></div>
                        <span className="absolute right-0 top-0 w-4 h-4 bg-red-500 rounded-full border-2 border-white animate-bounce"></span>
                    </button>
                )}
            </div>
            
            {/* Safe area spacer for mobile */}
            <style>{`
                .pb-safe { padding-bottom: env(safe-area-inset-bottom, 20px); }
            `}</style>
        </React.Fragment>
    );
}
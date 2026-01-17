function Footer() {
    return (
        <React.Fragment>
            {/* Spacer for fixed footer */}
            <div className="h-12 w-full"></div>
            
            <footer className="fixed bottom-0 left-0 w-full z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-lg border-t border-gray-100 dark:border-slate-800 transition-all duration-300">
                <div className="max-w-4xl mx-auto px-4 h-10 sm:h-12 flex items-center justify-center gap-3 text-[10px] sm:text-xs pb-safe">
                    <span className="text-gray-400 font-medium">
                        © 2026 Kuis Pintar
                    </span>
                    <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-600"></span>
                    <span className="text-indigo-400 font-bold tracking-wide animate-pulse-slow">
                        Created by Binndev
                    </span>
                </div>
            </footer>

            {/* Floating WhatsApp Button - Moved up slightly */}
            <a 
                href="https://whatsapp.com/channel/0029VazV2FbKQuJRmkoqfq0p" 
                target="_blank" 
                rel="noopener noreferrer"
                className="fixed bottom-14 right-4 sm:right-6 z-50 flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg shadow-green-200 dark:shadow-none transition-all duration-300 hover:scale-110 hover:-translate-y-1 active:scale-95 group animate-pop-in"
                title="Gabung Channel Update"
            >
                <div className="icon-message-circle text-2xl group-hover:animate-pulse"></div>
            </a>
        </React.Fragment>
    );
}
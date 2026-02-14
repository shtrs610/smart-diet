import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Camera, User } from 'lucide-react';
import { clsx } from 'clsx';
import { AnimatePresence, motion } from 'framer-motion';

export function AppLayout() {
    const navigate = useNavigate();
    const location = useLocation();

    const isActive = (path: string) => location.pathname === path;

    return (
        <div className="min-h-screen bg-slate-50 pb-24 font-sans text-slate-900 overflow-hidden">
            <main className="max-w-md mx-auto min-h-screen bg-white shadow-2xl relative">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={location.pathname}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="min-h-screen"
                    >
                        <Outlet />
                    </motion.div>
                </AnimatePresence>

                {/* Bottom Navigation */}
                <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-t border-slate-100 pb-safe">
                    <div className="max-w-md mx-auto flex items-center justify-around h-16 px-4">
                        <button
                            onClick={() => navigate('/')}
                            className={clsx("flex flex-col items-center gap-1 w-16 transition-colors", isActive('/') ? "text-indigo-600" : "text-slate-400 hover:text-slate-600")}
                        >
                            <motion.div whileTap={{ scale: 0.9 }}>
                                <LayoutDashboard size={24} strokeWidth={isActive('/') ? 2.5 : 2} />
                            </motion.div>
                            <span className="text-[10px] font-medium">ホーム</span>
                        </button>

                        <button
                            onClick={() => navigate('/camera')}
                            className="flex flex-col items-center justify-center -mt-6"
                        >
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="bg-gradient-to-tr from-indigo-600 to-purple-600 text-white p-4 rounded-full shadow-lg shadow-indigo-200"
                            >
                                <Camera size={28} />
                            </motion.div>
                        </button>

                        <button
                            onClick={() => navigate('/settings')}
                            className={clsx("flex flex-col items-center gap-1 w-16 transition-colors", isActive('/settings') ? "text-indigo-600" : "text-slate-400 hover:text-slate-600")}
                        >
                            <motion.div whileTap={{ scale: 0.9 }}>
                                <User size={24} strokeWidth={isActive('/settings') ? 2.5 : 2} />
                            </motion.div>
                            <span className="text-[10px] font-medium">設定</span>
                        </button>
                    </div>
                </nav>
            </main>
        </div>
    );
}

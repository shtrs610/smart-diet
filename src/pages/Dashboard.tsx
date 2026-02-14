import { useUserData } from '../hooks/useUserData';
import { Card } from '../components/ui/Card';
import { TrendingDown, Activity, Utensils, Flame, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export function Dashboard() {
    const { profile, getDailyLog, calculateBMI, calculateTDEE } = useUserData();
    const navigate = useNavigate();

    const today = new Date().toISOString().split('T')[0];
    const dailyLog = getDailyLog(today);

    const totalCalories = dailyLog.meals.reduce((sum, meal) => sum + meal.calories, 0);
    const tdee = calculateTDEE(profile);
    const remaing = tdee - totalCalories;
    const progress = Math.min(100, (totalCalories / tdee) * 100);

    const bmi = calculateBMI(profile.weight, profile.height);
    const bmiNumber = parseFloat(bmi);
    let bmiColor = 'text-green-600';
    let bmiBg = 'bg-green-100';

    if (bmiNumber < 18.5) { bmiColor = 'text-blue-500'; bmiBg = 'bg-blue-100'; }
    else if (bmiNumber >= 25) { bmiColor = 'text-orange-500'; bmiBg = 'bg-orange-100'; }
    else if (bmiNumber >= 30) { bmiColor = 'text-red-500'; bmiBg = 'bg-red-100'; }

    return (
        <div className="pb-24 pt-12 px-6 space-y-8 bg-slate-50 min-h-screen">
            {/* Header */}
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">今日の進捗</h1>
                    <p className="text-slate-500 font-medium">{new Date().toLocaleDateString('ja-JP', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
                </div>
                <div className={`px-3 py-1 rounded-full ${bmiBg} ${bmiColor} font-bold text-sm flex items-center gap-1`}>
                    <span>BMI</span>
                    <span className="text-lg">{bmi}</span>
                </div>
            </div>

            {/* Hero Card */}
            <Card className="p-6 relative overflow-hidden bg-white shadow-xl shadow-indigo-100 border-none ring-1 ring-slate-100">
                <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-full -mr-16 -mt-16 opacity-70" />

                <div className="relative z-10 flex flex-col items-center justify-center py-4">
                    {/* Circular Progress */}
                    <div className="relative w-48 h-48 flex items-center justify-center">
                        <svg className="w-full h-full transform -rotate-90">
                            <circle cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-slate-100" />
                            <circle cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-indigo-600 transition-all duration-1000 ease-out" strokeDasharray={552} strokeDashoffset={552 - (552 * progress) / 100} strokeLinecap="round" />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">REMAINING</span>
                            <span className="text-5xl font-extrabold text-slate-900 tracking-tighter">{Math.max(0, remaing)}</span>
                            <span className="text-slate-400 text-sm font-medium mt-1">kcal</span>
                        </div>
                    </div>
                </div>

                <div className="mt-6 flex justify-between text-center divide-x divide-slate-100">
                    <div className="px-4 w-1/2">
                        <p className="text-xs text-slate-400 mb-1 font-bold uppercase">摂取カロリー</p>
                        <p className="font-bold text-lg text-indigo-600">{totalCalories}</p>
                    </div>
                    <div className="px-4 w-1/2">
                        <p className="text-xs text-slate-400 mb-1 font-bold uppercase">目標 (TDEE)</p>
                        <p className="font-bold text-lg text-slate-700">{tdee}</p>
                    </div>
                </div>
            </Card>

            {/* Weight Progress */}
            <div className="grid grid-cols-2 gap-4">
                <Card className="p-4 flex flex-col gap-2 items-start hover:shadow-md transition-shadow cursor-pointer" onClick={() => navigate('/settings')}>
                    <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
                        <Activity size={20} />
                    </div>
                    <div>
                        <p className="text-xs text-slate-400 font-medium">現在の体重</p>
                        <p className="text-xl font-bold text-slate-800">{profile.weight} <span className="text-sm font-normal text-slate-400">kg</span></p>
                    </div>
                </Card>
                <Card className="p-4 flex flex-col gap-2 items-start hover:shadow-md transition-shadow cursor-pointer" onClick={() => navigate('/settings')}>
                    <div className="p-2 bg-green-50 text-green-600 rounded-xl">
                        <TrendingDown size={20} />
                    </div>
                    <div>
                        <p className="text-xs text-slate-400 font-medium">目標体重</p>
                        <p className="text-xl font-bold text-slate-800">{profile.targetWeight} <span className="text-sm font-normal text-slate-400">kg</span></p>
                    </div>
                </Card>
            </div>

            {/* Meals List */}
            <div>
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                        <Flame className="text-orange-500 fill-orange-500" size={20} />
                        最近の食事
                    </h2>
                    <button onClick={() => navigate('/camera')} className="text-indigo-600 text-sm font-medium hover:bg-indigo-50 px-3 py-1 rounded-full transition-colors flex items-center">
                        追加する <ChevronRight size={14} />
                    </button>
                </div>

                <div className="space-y-3">
                    {dailyLog.meals.length === 0 ? (
                        <div className="text-center py-12 bg-white rounded-3xl border border-dashed border-slate-200">
                            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-3">
                                <Utensils className="text-slate-300" />
                            </div>
                            <p className="text-slate-400 text-sm font-medium">今日の記録はまだありません</p>
                            <button onClick={() => navigate('/camera')} className="mt-4 bg-indigo-600 text-white px-6 py-2 rounded-full font-bold text-sm shadow-lg shadow-indigo-200 hover:scale-105 transition-transform">
                                写真を撮る
                            </button>
                        </div>
                    ) : (
                        dailyLog.meals.map((meal, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                            >
                                <Card className="p-3 flex gap-4 items-center group active:scale-98 transition-transform">
                                    <div className="w-20 h-20 bg-slate-100 rounded-2xl overflow-hidden flex-shrink-0 shadow-inner">
                                        {meal.imageUrl ? (
                                            <img src={meal.imageUrl} alt={meal.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center text-slate-300">
                                                <Utensils size={24} />
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-bold text-slate-800 text-base truncate">{meal.name}</h3>
                                        <p className="text-slate-400 text-xs">{(new Date(meal.timestamp)).toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' })}</p>
                                        <div className="flex gap-2 mt-2">
                                            <span className="text-[10px] px-2 py-0.5 bg-slate-100 text-slate-500 rounded-full">P: {meal.protein}g</span>
                                            <span className="text-[10px] px-2 py-0.5 bg-slate-100 text-slate-500 rounded-full">F: {meal.fat}g</span>
                                            <span className="text-[10px] px-2 py-0.5 bg-slate-100 text-slate-500 rounded-full">C: {meal.carbs}g</span>
                                        </div>
                                    </div>
                                    <div className="text-right pr-2">
                                        <p className="font-extrabold text-lg text-indigo-600">{meal.calories}</p>
                                        <p className="text-[10px] text-slate-400 font-medium uppercase">kcal</p>
                                    </div>
                                </Card>
                            </motion.div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}

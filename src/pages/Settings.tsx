import { useUserData } from '../hooks/useUserData';
import { Card } from '../components/ui/Card';
import { User, Ruler, Weight, Activity, Bell } from 'lucide-react';
import { useState } from 'react';

const ACTIVITY_LEVEL_LABELS = {
    sedentary: 'あまり動かない (デスクワーク等)',
    light: '軽い運動 (週1-3回)',
    moderate: '適度な運動 (週3-5回)',
    active: '活発な運動 (週6-7回)',
    very_active: '非常に活発 (肉体労働・アスリート)'
};

export function Settings() {
    const { profile, updateProfile, calculateTDEE } = useUserData();
    const [isSaved, setIsSaved] = useState(false);

    const tdee = calculateTDEE(profile);

    const handleChange = (key: keyof typeof profile, value: any) => {
        updateProfile({ [key]: value });
        setIsSaved(true);
        setTimeout(() => setIsSaved(false), 2000);
    };

    return (
        <div className="pb-24 pt-10 px-6 space-y-6 bg-slate-50 min-h-screen">
            <h1 className="text-2xl font-bold text-slate-900">設定</h1>

            <Card className="p-0 divide-y divide-slate-100">
                <div className="p-4 flex items-center gap-3">
                    <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg">
                        <User size={20} />
                    </div>
                    <div className="flex-1">
                        <label className="text-xs text-slate-400 block">年齢</label>
                        <input
                            type="number"
                            value={profile.age}
                            onChange={(e) => handleChange('age', parseInt(e.target.value))}
                            className="font-medium text-slate-800 w-full outline-none"
                        />
                    </div>
                </div>

                <div className="p-4 flex items-center gap-3">
                    <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg">
                        <Ruler size={20} />
                    </div>
                    <div className="flex-1">
                        <label className="text-xs text-slate-400 block">身長 (cm)</label>
                        <input
                            type="number"
                            value={profile.height}
                            onChange={(e) => handleChange('height', parseInt(e.target.value))}
                            className="font-medium text-slate-800 w-full outline-none"
                        />
                    </div>
                </div>

                <div className="p-4 flex items-center gap-3">
                    <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg">
                        <Weight size={20} />
                    </div>
                    <div className="flex-1">
                        <label className="text-xs text-slate-400 block">現在の体重 (kg)</label>
                        <input
                            type="number"
                            value={profile.weight}
                            onChange={(e) => handleChange('weight', parseFloat(e.target.value))}
                            className="font-medium text-slate-800 w-full outline-none"
                        />
                    </div>
                </div>

                <div className="p-4 flex items-center gap-3">
                    <div className="p-2 bg-green-100 text-green-600 rounded-lg">
                        <Weight size={20} />
                    </div>
                    <div className="flex-1">
                        <label className="text-xs text-slate-400 block">目標体重 (kg)</label>
                        <input
                            type="number"
                            value={profile.targetWeight}
                            onChange={(e) => handleChange('targetWeight', parseFloat(e.target.value))}
                            className="font-medium text-slate-800 w-full outline-none"
                        />
                    </div>
                </div>
            </Card>

            <div className="space-y-2">
                <h3 className="text-sm font-bold text-slate-900 ml-1">活動レベル</h3>
                <Card className="p-2 space-y-1">
                    {(Object.keys(ACTIVITY_LEVEL_LABELS) as Array<keyof typeof ACTIVITY_LEVEL_LABELS>).map((level) => (
                        <button
                            key={level}
                            onClick={() => handleChange('activityLevel', level)}
                            className={`w-full text-left px-4 py-3 rounded-xl transition-colors flex justify-between items-center ${profile.activityLevel === level ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-slate-600 hover:bg-slate-50'}`}
                        >
                            <span className="text-sm">{ACTIVITY_LEVEL_LABELS[level]}</span>
                            {profile.activityLevel === level && <CheckIcon />}
                        </button>
                    ))}
                </Card>
            </div>

            <div className="space-y-2">
                <h3 className="text-sm font-bold text-slate-900 ml-1">通知設定</h3>
                <Card className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${profile.notificationsEnabled ? 'bg-orange-100 text-orange-600' : 'bg-slate-100 text-slate-400'}`}>
                            <Bell size={20} />
                        </div>
                        <div>
                            <p className="font-bold text-slate-800">食事の記録忘れ防止</p>
                            <p className="text-xs text-slate-400">
                                {profile.notificationsEnabled ? 'オン (許可済み)' : 'オフ'}
                            </p>
                        </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input
                            type="checkbox"
                            className="sr-only peer"
                            checked={profile.notificationsEnabled}
                            onChange={() => {
                                if (!profile.notificationsEnabled) {
                                    Notification.requestPermission().then(permission => {
                                        if (permission === 'granted') {
                                            handleChange('notificationsEnabled', true);
                                            new Notification('SmartDiet', { body: '通知設定がオンになりました！' });
                                        } else {
                                            alert('通知の許可が必要です');
                                        }
                                    });
                                } else {
                                    handleChange('notificationsEnabled', false);
                                }
                            }}
                        />
                        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                    </label>
                </Card>
                {profile.notificationsEnabled && (
                    <button
                        onClick={() => new Notification('SmartDiet', { body: 'もうすぐランチの時間です！カロリーを記録しましょう🍽️' })}
                        className="text-xs text-indigo-500 font-medium underline px-2"
                    >
                        テスト通知を送る
                    </button>
                )}
            </div>

            <Card className="p-4 bg-slate-800 text-white">
                <div className="flex justify-between items-center">
                    <div>
                        <p className="text-sm text-slate-400">1日の目標 (TDEE)</p>
                        <p className="text-2xl font-bold">{tdee} kcal</p>
                    </div>
                    <Activity className="text-indigo-400" />
                </div>
            </Card>

            {isSaved && (
                <div className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-slate-800 text-white px-4 py-2 rounded-full text-sm shadow-lg animate-fade-in-up">
                    設定を保存しました
                </div>
            )}
        </div>
    );
}

function CheckIcon() {
    return (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
    )
}

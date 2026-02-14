import { useState, useRef } from 'react';
import { Camera as CameraIcon, Upload, Check, RotateCcw, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { analyzeFoodImage } from '../services/aiAnalysis';
import { useUserData } from '../hooks/useUserData';
import type { Meal } from '../types';

export function CameraInput() {
    const [image, setImage] = useState<string | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [result, setResult] = useState<Omit<Meal, 'id' | 'timestamp'> | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const { addMeal } = useUserData();
    const navigate = useNavigate();

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Show preview
        const previewUrl = URL.createObjectURL(file);
        setImage(previewUrl);
        setResult(null);

        // Auto analyze
        setIsAnalyzing(true);
        try {
            const analysis = await analyzeFoodImage(file);
            setResult(analysis);
        } catch (error) {
            console.error("Analysis failed", error);
            alert("画像の分析に失敗しました");
        } finally {
            setIsAnalyzing(false);
        }
    };

    const handleSave = () => {
        if (!result) return;

        const newMeal: Meal = {
            ...result,
            id: Date.now().toString(),
            timestamp: new Date().toISOString()
        };

        const today = new Date().toISOString().split('T')[0];
        addMeal(today, newMeal);
        navigate('/');
    };

    const reset = () => {
        setImage(null);
        setResult(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    return (
        <div className="min-h-screen bg-slate-900 text-white relative flex flex-col">
            {/* Background / Preview */}
            <div className="flex-1 relative overflow-hidden bg-black flex items-center justify-center">
                {image ? (
                    <img src={image} alt="Preview" className="w-full h-full object-contain" />
                ) : (
                    <div className="text-center space-y-4 p-8">
                        <div className="w-20 h-20 rounded-full bg-slate-800 flex items-center justify-center mx-auto mb-4 border border-slate-700">
                            <CameraIcon size={32} className="text-slate-400" />
                        </div>
                        <h2 className="text-xl font-medium">食事の写真を撮る</h2>
                        <p className="text-slate-400 text-sm max-w-xs mx-auto">AIが写真からカロリーと栄養素を自動的に分析します。</p>
                    </div>
                )}

                {/* Input triggers */}
                {!image && (
                    <div className="absolute bottom-32 left-0 right-0 px-8 flex flex-col gap-4">
                        <Button
                            size="lg"
                            className="w-full bg-white text-black hover:bg-slate-200"
                            onClick={() => fileInputRef.current?.click()}
                        >
                            <Upload className="mr-2" size={20} />
                            写真を選択
                        </Button>
                        <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            ref={fileInputRef}
                            onChange={handleFileChange}
                        />
                    </div>
                )}
            </div>

            {/* Analysis Overlay */}
            {image && (
                <div className="bg-slate-900 rounded-t-3xl p-6 absolute bottom-0 left-0 right-0 pb-28 shadow-2xl border-t border-slate-800">
                    {isAnalyzing ? (
                        <div className="text-center py-8">
                            <Loader2 className="animate-spin text-indigo-500 mx-auto mb-4" size={32} />
                            <h3 className="text-lg font-bold">分析中...</h3>
                            <p className="text-slate-400 text-sm">食材とカロリーを特定しています</p>
                        </div>
                    ) : result ? (
                        <div className="space-y-6">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="text-2xl font-bold">{result.name}</h3>
                                    <p className="text-indigo-400 font-medium text-lg">{result.calories} kcal</p>
                                </div>
                                <Button variant="ghost" size="icon" onClick={reset} className="text-slate-400 hover:text-white hover:bg-slate-800">
                                    <RotateCcw size={20} />
                                </Button>
                            </div>

                            <div className="grid grid-cols-3 gap-3">
                                <div className="bg-slate-800 p-3 rounded-xl text-center">
                                    <p className="text-xs text-slate-400 mb-1">たんぱく質</p>
                                    <p className="font-bold">{result.protein}g</p>
                                </div>
                                <div className="bg-slate-800 p-3 rounded-xl text-center">
                                    <p className="text-xs text-slate-400 mb-1">脂質</p>
                                    <p className="font-bold">{result.fat}g</p>
                                </div>
                                <div className="bg-slate-800 p-3 rounded-xl text-center">
                                    <p className="text-xs text-slate-400 mb-1">炭水化物</p>
                                    <p className="font-bold">{result.carbs}g</p>
                                </div>
                            </div>

                            <Button size="lg" className="w-full bg-indigo-600 hover:bg-indigo-500 text-white" onClick={handleSave}>
                                <Check className="mr-2" size={20} />
                                記録する
                            </Button>
                        </div>
                    ) : null}
                </div>
            )}
        </div>
    );
}

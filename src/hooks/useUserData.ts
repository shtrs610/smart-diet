import { useState, useEffect } from 'react';
import type { AppState, UserProfile, DailyLog, Meal } from '../types';

const STORAGE_KEY = 'smart_diet_app_data';

const INITIAL_STATE: AppState = {
    profile: {
        height: 170,
        weight: 60,
        targetWeight: 55,
        gender: 'female',
        age: 30,
        activityLevel: 'moderate',
        notificationsEnabled: false,
    },
    logs: {},
};

export function useUserData() {
    const [state, setState] = useState<AppState>(() => {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored ? JSON.parse(stored) : INITIAL_STATE;
    });

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }, [state]);

    const updateProfile = (profile: Partial<UserProfile>) => {
        setState((prev) => ({
            ...prev,
            profile: { ...prev.profile, ...profile },
        }));
    };

    const getDailyLog = (date: string): DailyLog => {
        return state.logs[date] || { date, meals: [] };
    };

    const addMeal = (date: string, meal: Meal) => {
        setState((prev) => {
            const currentLog = prev.logs[date] || { date, meals: [] };
            return {
                ...prev,
                logs: {
                    ...prev.logs,
                    [date]: {
                        ...currentLog,
                        meals: [...currentLog.meals, meal],
                    },
                },
            };
        });
    };

    const updateDailyWeight = (date: string, weight: number) => {
        setState((prev) => {
            // Also update current weight in profile if it's today
            const isToday = date === new Date().toISOString().split('T')[0];
            const newProfile = isToday ? { ...prev.profile, weight } : prev.profile;

            const currentLog = prev.logs[date] || { date, meals: [] };

            return {
                ...prev,
                profile: newProfile,
                logs: {
                    ...prev.logs,
                    [date]: { ...currentLog, weight }
                }
            };
        });
    };

    const calculateBMI = (weight: number, heightCm: number) => {
        const heightM = heightCm / 100;
        return (weight / (heightM * heightM)).toFixed(1);
    };

    const calculateBMR = (profile: UserProfile) => {
        // Mifflin-St Jeor Equation
        let bmr = 10 * profile.weight + 6.25 * profile.height - 5 * profile.age;
        bmr += profile.gender === 'male' ? 5 : -161;
        return Math.round(bmr);
    };

    const calculateTDEE = (profile: UserProfile) => {
        const bmr = calculateBMR(profile);
        const multipliers = {
            sedentary: 1.2,
            light: 1.375,
            moderate: 1.55,
            active: 1.725,
            very_active: 1.9
        };
        return Math.round(bmr * multipliers[profile.activityLevel]);
    }

    return {
        profile: state.profile,
        logs: state.logs,
        updateProfile,
        getDailyLog,
        addMeal,
        updateDailyWeight,
        calculateBMI,
        calculateTDEE
    };
}

export interface UserProfile {
    height: number; // cm
    weight: number; // kg (current)
    targetWeight: number; // kg
    gender: 'male' | 'female' | 'other';
    age: number;
    activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
    notificationsEnabled: boolean;
}

export interface Meal {
    id: string;
    name: string;
    calories: number;
    protein: number;
    fat: number;
    carbs: number;
    imageUrl?: string;
    timestamp: string; // ISO string
}

export interface DailyLog {
    date: string; // YYYY-MM-DD
    weight?: number;
    meals: Meal[];
}

export interface AppState {
    profile: UserProfile;
    logs: Record<string, DailyLog>; // Keyed by YYYY-MM-DD
}

import type { Meal } from "../types";

// Mock response data
const MOCK_RESULTS = [
    { name: "シーザーサラダ", calories: 350, protein: 12, fat: 25, carbs: 15 },
    { name: "焼き鮭定食", calories: 450, protein: 40, fat: 20, carbs: 0 },
    { name: "カルボナーラ", calories: 650, protein: 25, fat: 35, carbs: 55 },
    { name: "チーズバーガー", calories: 550, protein: 30, fat: 30, carbs: 40 },
    { name: "フルーツパフェ", calories: 250, protein: 8, fat: 5, carbs: 45 },
];

export async function analyzeFoodImage(_imageFile: File): Promise<Omit<Meal, 'id' | 'timestamp'>> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Convert to Base64 for persistence
    const base64Image = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.readAsDataURL(_imageFile);
    });

    // Return random result
    const random = MOCK_RESULTS[Math.floor(Math.random() * MOCK_RESULTS.length)];

    return {
        ...random,
        imageUrl: base64Image
    };
}

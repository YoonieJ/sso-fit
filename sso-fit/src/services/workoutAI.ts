export interface UserPreferences {
    goals: string[];
    currentWeight: number;
    weightGoals: number;
    height: number;
    gender: string;
    race: string;
    bodyType: string;
    dietaryRestrictions: string[];
    medications: string[];
    supplements: Supplement[];
}

export interface Supplement {
    name: string;
    dosage: number;
}

export function generateWorkoutRoutine(preferences: UserPreferences): string[] {
    const routines: string[] = [];
    
    // AI logic to generate workout routines based on user preferences
    if (preferences.goals.includes("lose weight")) {
        routines.push("Cardio: 30 minutes");
        routines.push("Strength Training: Full Body");
    }
    if (preferences.goals.includes("bulk")) {
        routines.push("Strength Training: Upper Body");
        routines.push("Strength Training: Lower Body");
    }
    // Additional logic for other goals...

    return routines;
}

export function customizeRoutine(existingRoutine: string[], modifications: string[]): string[] {
    const customizedRoutine = [...existingRoutine];

    modifications.forEach(modification => {
        if (!customizedRoutine.includes(modification)) {
            customizedRoutine.push(modification);
        }
    });

    return customizedRoutine;
}
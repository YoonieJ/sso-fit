export const validateWeight = (weight: number): boolean => {
    return weight > 0;
};

export const validateHeight = (height: number): boolean => {
    return height > 0;
};

export const validateGoals = (goals: string[]): boolean => {
    return goals.length > 0;
};

export const validateUserInfo = (userInfo: {
    weight: number;
    height: number;
    gender: string;
    race: string;
    bodyType: string;
}): boolean => {
    return validateWeight(userInfo.weight) &&
           validateHeight(userInfo.height) &&
           userInfo.gender !== '' &&
           userInfo.race !== '' &&
           userInfo.bodyType !== '';
};

export const validateDietaryRestrictions = (restrictions: string[]): boolean => {
    return restrictions.length > 0;
};

export const validateSupplementInput = (supplement: string): boolean => {
    return supplement.trim() !== '';
};
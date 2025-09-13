import axios from 'axios';

const SUPPLEMENT_API_URL = 'https://api.supplements.com'; // Replace with actual API URL

export const fetchSupplementData = async (supplementName) => {
    try {
        const response = await axios.get(`${SUPPLEMENT_API_URL}/supplements/${supplementName}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching supplement data:', error);
        throw error;
    }
};

export const calculateNutritionalValues = (supplementData) => {
    // Logic to calculate nutritional values based on supplement data
    const nutritionalValues = {
        // Example structure
        calories: supplementData.calories,
        protein: supplementData.protein,
        carbs: supplementData.carbs,
        fats: supplementData.fats,
    };
    return nutritionalValues;
};

export const recommendSupplements = (userGoals, currentSupplements) => {
    // Logic to recommend supplements based on user goals and current supplements
    const recommendations = [];
    
    // Example logic
    if (userGoals.includes('lose weight')) {
        recommendations.push('Fat Burner');
    }
    if (userGoals.includes('gain weight')) {
        recommendations.push('Protein Powder');
    }
    
    return recommendations.filter(supplement => !currentSupplements.includes(supplement));
};
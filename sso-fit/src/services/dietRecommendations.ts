export const getDietRecommendations = (goals, restrictions) => {
    const recommendations = [];

    if (goals.includes('lose weight')) {
        recommendations.push('Consider a calorie deficit diet with high protein intake.');
    }
    if (goals.includes('stay lean')) {
        recommendations.push('Focus on balanced meals with lean proteins and healthy fats.');
    }
    if (goals.includes('bulk')) {
        recommendations.push('Increase caloric intake with nutrient-dense foods.');
    }
    if (goals.includes('cut')) {
        recommendations.push('Incorporate more vegetables and whole grains into your meals.');
    }
    if (goals.includes('gain weight')) {
        recommendations.push('Add snacks between meals and choose high-calorie foods.');

    }

    if (restrictions.includes('gluten')) {
        recommendations.push('Explore gluten-free grains like quinoa and rice.');
    }
    if (restrictions.includes('dairy')) {
        recommendations.push('Consider plant-based milk alternatives and dairy-free yogurts.');
    }
    if (restrictions.includes('nuts')) {
        recommendations.push('Look for nut-free protein sources like seeds and legumes.');
    }

    return recommendations;
};

export const suggestMealPlans = (goals) => {
    const mealPlans = {
        'lose weight': ['Grilled chicken salad', 'Quinoa and black bean bowl'],
        'stay lean': ['Salmon with asparagus', 'Turkey and vegetable stir-fry'],
        'bulk': ['Pasta with meat sauce', 'Smoothie with protein powder'],
        'cut': ['Vegetable soup', 'Zucchini noodles with marinara'],
        'gain weight': ['Peanut butter banana smoothie', 'Rice and beans with avocado'],
    };

    return mealPlans[goals] || [];
};
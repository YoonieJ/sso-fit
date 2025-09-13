export const formatWeight = (weight: number): string => {
    return `${weight} kg`;
};

export const calculateBMI = (weight: number, height: number): number => {
    return weight / ((height / 100) ** 2);
};

export const getBodyTypeDescription = (bodyType: string, gender: string): string => {
    const descriptions = {
        male: {
            pear: "Wider hips and narrower shoulders.",
            hourglass: "Balanced proportions with a defined waist.",
            // Add more body types as needed
        },
        female: {
            pear: "Wider hips and narrower shoulders.",
            hourglass: "Balanced proportions with a defined waist.",
            // Add more body types as needed
        }
    };
    return descriptions[gender][bodyType] || "Unknown body type.";
};

export const validateInput = (value: string, type: string): boolean => {
    switch (type) {
        case 'weight':
            return !isNaN(Number(value)) && Number(value) > 0;
        case 'height':
            return !isNaN(Number(value)) && Number(value) > 0;
        // Add more validation cases as needed
        default:
            return true;
    }
};
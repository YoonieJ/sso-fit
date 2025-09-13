import React, { useState } from 'react';
import { fetchSupplementData } from '../services/supplementAPI';

const SupplementsAndFood = () => {
    const [dietaryRestrictions, setDietaryRestrictions] = useState('');
    const [medications, setMedications] = useState('');
    const [supplements, setSupplements] = useState([{ name: '', dosage: '' }]);
    const [recommendations, setRecommendations] = useState([]);

    const handleSupplementChange = (index, field, value) => {
        const newSupplements = [...supplements];
        newSupplements[index][field] = value;
        setSupplements(newSupplements);
    };

    const addSupplement = () => {
        setSupplements([...supplements, { name: '', dosage: '' }]);
    };

    const removeSupplement = (index) => {
        const newSupplements = supplements.filter((_, i) => i !== index);
        setSupplements(newSupplements);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const supplementData = await fetchSupplementData(supplements);
        setRecommendations(supplementData);
    };

    return (
        <div>
            <h2>Supplements and Food</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Dietary Restrictions:</label>
                    <input
                        type="text"
                        value={dietaryRestrictions}
                        onChange={(e) => setDietaryRestrictions(e.target.value)}
                    />
                </div>
                <div>
                    <label>Medications:</label>
                    <input
                        type="text"
                        value={medications}
                        onChange={(e) => setMedications(e.target.value)}
                    />
                </div>
                <h3>Supplements</h3>
                {supplements.map((supplement, index) => (
                    <div key={index}>
                        <input
                            type="text"
                            placeholder="Supplement Name"
                            value={supplement.name}
                            onChange={(e) => handleSupplementChange(index, 'name', e.target.value)}
                        />
                        <input
                            type="text"
                            placeholder="Dosage"
                            value={supplement.dosage}
                            onChange={(e) => handleSupplementChange(index, 'dosage', e.target.value)}
                        />
                        <button type="button" onClick={() => removeSupplement(index)}>Remove</button>
                    </div>
                ))}
                <button type="button" onClick={addSupplement}>Add Supplement</button>
                <button type="submit">Get Recommendations</button>
            </form>
            {recommendations.length > 0 && (
                <div>
                    <h3>Recommendations</h3>
                    <ul>
                        {recommendations.map((rec, index) => (
                            <li key={index}>{rec}</li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};

export default SupplementsAndFood;
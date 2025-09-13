import React, { useState } from 'react';

const GoalSettings = () => {
    const [goals, setGoals] = useState({
        loseWeight: false,
        stayLean: false,
        healthPurposes: false,
        cut: false,
        bulk: false,
        gainWeight: false,
    });

    const handleGoalChange = (event) => {
        const { name, checked } = event.target;
        setGoals((prevGoals) => ({
            ...prevGoals,
            [name]: checked,
        }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        // Handle the submission of goals (e.g., send to backend or store in state)
        console.log('Selected Goals:', goals);
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>Select Your Fitness Goals</h2>
            <label>
                <input
                    type="checkbox"
                    name="loseWeight"
                    checked={goals.loseWeight}
                    onChange={handleGoalChange}
                />
                Lose Weight
            </label>
            <label>
                <input
                    type="checkbox"
                    name="stayLean"
                    checked={goals.stayLean}
                    onChange={handleGoalChange}
                />
                Stay Lean
            </label>
            <label>
                <input
                    type="checkbox"
                    name="healthPurposes"
                    checked={goals.healthPurposes}
                    onChange={handleGoalChange}
                />
                Health Purposes
            </label>
            <label>
                <input
                    type="checkbox"
                    name="cut"
                    checked={goals.cut}
                    onChange={handleGoalChange}
                />
                Cut
            </label>
            <label>
                <input
                    type="checkbox"
                    name="bulk"
                    checked={goals.bulk}
                    onChange={handleGoalChange}
                />
                Bulk
            </label>
            <label>
                <input
                    type="checkbox"
                    name="gainWeight"
                    checked={goals.gainWeight}
                    onChange={handleGoalChange}
                />
                Gain Weight
            </label>
            <button type="submit">Submit Goals</button>
        </form>
    );
};

export default GoalSettings;
import React, { useState } from 'react';
import { validateUserInfo } from '../utils/validation';

const UserInfoInput = () => {
    const [currentWeight, setCurrentWeight] = useState('');
    const [weightGoal, setWeightGoal] = useState('');
    const [height, setHeight] = useState('');
    const [gender, setGender] = useState('');
    const [race, setRace] = useState('');
    const [bodyType, setBodyType] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validateUserInfo({ currentWeight, weightGoal, height, gender, race, bodyType })) {
            // Handle valid submission (e.g., send data to the server or next step)
        } else {
            // Handle validation errors
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>Current Weight:</label>
                <input type="number" value={currentWeight} onChange={(e) => setCurrentWeight(e.target.value)} required />
            </div>
            <div>
                <label>Weight Goal:</label>
                <input type="text" value={weightGoal} onChange={(e) => setWeightGoal(e.target.value)} required />
            </div>
            <div>
                <label>Height:</label>
                <input type="number" value={height} onChange={(e) => setHeight(e.target.value)} required />
            </div>
            <div>
                <label>Gender:</label>
                <select value={gender} onChange={(e) => setGender(e.target.value)} required>
                    <option value="">Select</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                </select>
            </div>
            <div>
                <label>Race:</label>
                <input type="text" value={race} onChange={(e) => setRace(e.target.value)} required />
            </div>
            <div>
                <label>Body Type:</label>
                <select value={bodyType} onChange={(e) => setBodyType(e.target.value)} required>
                    <option value="">Select</option>
                    <option value="pear">Pear</option>
                    <option value="hourglass">Hourglass</option>
                    <option value="rectangle">Rectangle</option>
                    <option value="apple">Apple</option>
                </select>
            </div>
            <button type="submit">Submit</button>
        </form>
    );
};

export default UserInfoInput;
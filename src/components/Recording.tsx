import React, { useState } from 'react';

const Recording: React.FC = () => {
    const [selectedRoutine, setSelectedRoutine] = useState<string | null>(null);
    const [customRoutine, setCustomRoutine] = useState<{ name: string; reps: number; sets: number }[]>([]);
    const [workoutName, setWorkoutName] = useState('');
    const [reps, setReps] = useState(0);
    const [sets, setSets] = useState(0);

    const handleSelectRoutine = (routine: string) => {
        setSelectedRoutine(routine);
        // Logic to fetch and display routine details can be added here
    };

    const handleAddCustomWorkout = () => {
        if (workoutName && reps > 0 && sets > 0) {
            setCustomRoutine([...customRoutine, { name: workoutName, reps, sets }]);
            setWorkoutName('');
            setReps(0);
            setSets(0);
        }
    };

    return (
        <div>
            <h2>Record Your Workout</h2>
            <div>
                <h3>Select Existing Routine</h3>
                {/* Replace with actual routine options */}
                <button onClick={() => handleSelectRoutine('Routine 1')}>Routine 1</button>
                <button onClick={() => handleSelectRoutine('Routine 2')}>Routine 2</button>
            </div>
            <div>
                <h3>Create Custom Routine</h3>
                <input
                    type="text"
                    placeholder="Workout Name"
                    value={workoutName}
                    onChange={(e) => setWorkoutName(e.target.value)}
                />
                <input
                    type="number"
                    placeholder="Reps"
                    value={reps}
                    onChange={(e) => setReps(Number(e.target.value))}
                />
                <input
                    type="number"
                    placeholder="Sets"
                    value={sets}
                    onChange={(e) => setSets(Number(e.target.value))}
                />
                <button onClick={handleAddCustomWorkout}>Add Custom Workout</button>
            </div>
            <div>
                <h3>Custom Routine</h3>
                <ul>
                    {customRoutine.map((workout, index) => (
                        <li key={index}>
                            {workout.name} - {workout.reps} reps, {workout.sets} sets
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default Recording;
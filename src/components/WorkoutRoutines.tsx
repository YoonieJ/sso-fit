import React, { useState, useEffect } from 'react';
import { generateWorkoutRoutine } from '../services/workoutAI';

const WorkoutRoutines = () => {
    const [userPreferences, setUserPreferences] = useState({});
    const [workoutRoutine, setWorkoutRoutine] = useState([]);
    const [editing, setEditing] = useState(false);

    useEffect(() => {
        if (Object.keys(userPreferences).length > 0) {
            const routine = generateWorkoutRoutine(userPreferences);
            setWorkoutRoutine(routine);
        }
    }, [userPreferences]);

    const handleEditRoutine = (newRoutine) => {
        setWorkoutRoutine(newRoutine);
        setEditing(false);
    };

    return (
        <div>
            <h2>Your Workout Routine</h2>
            <ul>
                {workoutRoutine.map((exercise, index) => (
                    <li key={index}>
                        <h3>{exercise.name}</h3>
                        <p>Target Muscle: {exercise.targetMuscle}</p>
                        <p>Recommended Reps: {exercise.reps}</p>
                        <p>Recommended Sets: {exercise.sets}</p>
                    </li>
                ))}
            </ul>
            <button onClick={() => setEditing(true)}>Edit Routine</button>
            {editing && (
                <div>
                    {/* Component to edit the routine goes here */}
                    <h3>Edit Your Routine</h3>
                    {/* Implement editing functionality */}
                </div>
            )}
        </div>
    );
};

export default WorkoutRoutines;
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [activities, setActivities] = useState(() => {
    const saved = localStorage.getItem("activities");
    return saved ? JSON.parse(saved) : [];
  });

  const [goal, setGoal] = useState(() => {
    return localStorage.getItem("goal") || "10000";
  });

  const [exercise, setExercise] = useState("");
  const [duration, setDuration] = useState("");
  const [steps, setSteps] = useState("");
  const [calories, setCalories] = useState("");

  useEffect(() => {
    localStorage.setItem("activities", JSON.stringify(activities));
  }, [activities]);

  useEffect(() => {
    localStorage.setItem("goal", goal);
  }, [goal]);

  const addActivity = () => {
    if (!exercise || !duration || !steps || !calories) {
      alert("Please fill all fields.");
      return;
    }

    const newActivity = {
      exercise,
      duration,
      steps,
      calories,
    };

    setActivities((prev) => [...prev, newActivity]);

    setExercise("");
    setDuration("");
    setSteps("");
    setCalories("");
  };

  const deleteActivity = (index) => {
    const updated = activities.filter((_, i) => i !== index);
    setActivities(updated);
  };

  const totalSteps = activities.reduce(
    (sum, activity) => sum + Number(activity.steps),
    0
  );

  const totalCalories = activities.reduce(
    (sum, activity) => sum + Number(activity.calories),
    0
  );

  const progress =
    goal > 0 ? Math.min((totalSteps / Number(goal)) * 100, 100) : 0;

  return (
    <div className="container">
      <h1>Fitness Tracker App</h1>

      <h2>Daily Goal</h2>

      <input
        type="number"
        placeholder="Enter Step Goal"
        value={goal}
        onChange={(e) => setGoal(e.target.value)}
      />

      <h2>Add Activity</h2>

      <input
        type="text"
        placeholder="Exercise Type"
        value={exercise}
        onChange={(e) => setExercise(e.target.value)}
      />

      <input
        type="number"
        placeholder="Workout Duration (minutes)"
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
      />

      <input
        type="number"
        placeholder="Steps"
        value={steps}
        onChange={(e) => setSteps(e.target.value)}
      />

      <input
        type="number"
        placeholder="Calories Burned"
        value={calories}
        onChange={(e) => setCalories(e.target.value)}
      />

      <button onClick={addActivity}>Add Activity</button>

      <hr />

      <h2>Dashboard</h2>

      <p><strong>Total Steps:</strong> {totalSteps}</p>

      <p><strong>Total Calories:</strong> {totalCalories}</p>

      <p><strong>Goal:</strong> {goal} steps</p>

      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      <p>{progress.toFixed(0)}% Goal Achieved</p>

      <hr />

      <h2>Today's Activities</h2>

      {activities.length === 0 ? (
        <p>No activities added yet.</p>
      ) : (
        activities.map((activity, index) => (
          <div key={index} className="activity-card">
            <p><strong>Exercise:</strong> {activity.exercise}</p>
            <p><strong>Duration:</strong> {activity.duration} minutes</p>
            <p><strong>Steps:</strong> {activity.steps}</p>
            <p><strong>Calories:</strong> {activity.calories}</p>

            <button onClick={() => deleteActivity(index)}>
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default App;